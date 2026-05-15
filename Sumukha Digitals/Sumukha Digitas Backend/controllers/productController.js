const Product = require('../models/Product');
const { uploadToCloudinary, deleteFromCloudinary } = require('../middleware/upload');

// @desc    Get all products (public, with filters)
// @route   GET /api/products
exports.getProducts = async (req, res) => {
  try {
    const { category, search, minPrice, maxPrice, sort, page = 1, limit = 12, featured } = req.query;

    const query = { isActive: true };

    if (category) query.category = category;
    if (featured === 'true') query.isFeatured = true;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (search) {
      query.$text = { $search: search };
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'price_asc') sortOption = { price: 1 };
    else if (sort === 'price_desc') sortOption = { price: -1 };
    else if (sort === 'name_asc') sortOption = { name: 1 };
    else if (sort === 'popular') sortOption = { 'rating.average': -1 };

    const skip = (Number(page) - 1) * Number(limit);

    const [products, total] = await Promise.all([
      Product.find(query)
        .populate('category', 'name slug')
        .sort(sortOption)
        .skip(skip)
        .limit(Number(limit)),
      Product.countDocuments(query),
    ]);

    res.json({
      products,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      total,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single product by slug
// @route   GET /api/products/:slug
exports.getProductBySlug = async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug })
      .populate('category', 'name slug')
      .populate('reviews.user', 'name');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create product (admin)
// @route   POST /api/products
exports.createProduct = async (req, res) => {
  try {
    const productData = req.body;

    // Handle image uploads
    if (req.files && req.files.length > 0) {
      const imagePromises = req.files.map((file) =>
        uploadToCloudinary(file.buffer, 'sumukha-digitals/products')
      );
      const images = await Promise.all(imagePromises);
      productData.images = images.map((img, i) => ({
        url: img.url,
        publicId: img.publicId,
        alt: productData.name || `Product image ${i + 1}`,
      }));
    }

    // Auto-generate slug
    if (!productData.slug) {
      productData.slug = productData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    }

    // Parse JSON fields from form-data
    if (typeof productData.variants === 'string') productData.variants = JSON.parse(productData.variants);
    if (typeof productData.specifications === 'string') productData.specifications = JSON.parse(productData.specifications);
    if (typeof productData.tags === 'string') productData.tags = JSON.parse(productData.tags);
    if (typeof productData.seo === 'string') productData.seo = JSON.parse(productData.seo);

    const product = await Product.create(productData);
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update product (admin)
// @route   PUT /api/products/:id
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const updateData = req.body;

    // Handle new image uploads
    if (req.files && req.files.length > 0) {
      const imagePromises = req.files.map((file) =>
        uploadToCloudinary(file.buffer, 'sumukha-digitals/products')
      );
      const newImages = await Promise.all(imagePromises);
      const formattedImages = newImages.map((img, i) => ({
        url: img.url,
        publicId: img.publicId,
        alt: updateData.name || product.name || `Product image ${i + 1}`,
      }));

      // Append to existing or replace
      if (updateData.replaceImages === 'true') {
        // Delete old images
        for (const img of product.images) {
          await deleteFromCloudinary(img.publicId);
        }
        updateData.images = formattedImages;
      } else {
        updateData.images = [...product.images, ...formattedImages];
      }
    }

    // Parse JSON fields
    if (typeof updateData.variants === 'string') updateData.variants = JSON.parse(updateData.variants);
    if (typeof updateData.specifications === 'string') updateData.specifications = JSON.parse(updateData.specifications);
    if (typeof updateData.tags === 'string') updateData.tags = JSON.parse(updateData.tags);
    if (typeof updateData.seo === 'string') updateData.seo = JSON.parse(updateData.seo);

    const updated = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete product (admin)
// @route   DELETE /api/products/:id
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Delete images from Cloudinary
    for (const img of product.images) {
      await deleteFromCloudinary(img.publicId);
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all products for admin (including inactive)
// @route   GET /api/products/admin/all
exports.getAdminProducts = async (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [products, total] = await Promise.all([
      Product.find(query).populate('category', 'name').sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Product.countDocuments(query),
    ]);

    res.json({ products, page: Number(page), pages: Math.ceil(total / Number(limit)), total });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete product image
// @route   DELETE /api/products/:id/images/:publicId
exports.deleteProductImage = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const publicId = decodeURIComponent(req.params.publicId);
    await deleteFromCloudinary(publicId);
    product.images = product.images.filter((img) => img.publicId !== publicId);
    await product.save();

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
