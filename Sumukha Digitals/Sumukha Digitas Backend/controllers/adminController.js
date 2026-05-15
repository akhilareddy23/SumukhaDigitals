const Banner = require('../models/Banner');
const Offer = require('../models/Offer');
const HomeSection = require('../models/HomeSection');
const SeoMeta = require('../models/SeoMeta');
const User = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { uploadToCloudinary, deleteFromCloudinary } = require('../middleware/upload');

// ========== BANNERS ==========
exports.getBanners = async (req, res) => {
  try { res.json(await Banner.find({ isActive: true }).sort({ order: 1 })); }
  catch (e) { res.status(500).json({ message: e.message }); }
};
exports.getAllBanners = async (req, res) => {
  try { res.json(await Banner.find().sort({ order: 1 })); }
  catch (e) { res.status(500).json({ message: e.message }); }
};
exports.createBanner = async (req, res) => {
  try {
    const data = req.body;
    if (req.files) {
      if (req.files.image) { const r = await uploadToCloudinary(req.files.image[0].buffer, 'sumukha-digitals/banners'); data.image = { url: r.url, publicId: r.publicId }; }
      if (req.files.mobileImage) { const r = await uploadToCloudinary(req.files.mobileImage[0].buffer, 'sumukha-digitals/banners'); data.mobileImage = { url: r.url, publicId: r.publicId }; }
    }
    res.status(201).json(await Banner.create(data));
  } catch (e) { res.status(500).json({ message: e.message }); }
};
exports.updateBanner = async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);
    if (!banner) return res.status(404).json({ message: 'Not found' });
    const data = req.body;
    if (req.files) {
      if (req.files.image) { await deleteFromCloudinary(banner.image.publicId); const r = await uploadToCloudinary(req.files.image[0].buffer, 'sumukha-digitals/banners'); data.image = { url: r.url, publicId: r.publicId }; }
      if (req.files.mobileImage) { await deleteFromCloudinary(banner.mobileImage?.publicId); const r = await uploadToCloudinary(req.files.mobileImage[0].buffer, 'sumukha-digitals/banners'); data.mobileImage = { url: r.url, publicId: r.publicId }; }
    }
    res.json(await Banner.findByIdAndUpdate(req.params.id, data, { new: true }));
  } catch (e) { res.status(500).json({ message: e.message }); }
};
exports.deleteBanner = async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);
    if (!banner) return res.status(404).json({ message: 'Not found' });
    await deleteFromCloudinary(banner.image.publicId);
    if (banner.mobileImage?.publicId) await deleteFromCloudinary(banner.mobileImage.publicId);
    await Banner.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// ========== OFFERS ==========
exports.getActiveOffers = async (req, res) => {
  try { res.json(await Offer.find({ isActive: true, validTill: { $gte: new Date() } })); }
  catch (e) { res.status(500).json({ message: e.message }); }
};
exports.getAllOffers = async (req, res) => {
  try { res.json(await Offer.find().sort({ createdAt: -1 })); }
  catch (e) { res.status(500).json({ message: e.message }); }
};
exports.createOffer = async (req, res) => {
  try { res.status(201).json(await Offer.create(req.body)); }
  catch (e) { res.status(500).json({ message: e.message }); }
};
exports.updateOffer = async (req, res) => {
  try { const o = await Offer.findByIdAndUpdate(req.params.id, req.body, { new: true }); if (!o) return res.status(404).json({ message: 'Not found' }); res.json(o); }
  catch (e) { res.status(500).json({ message: e.message }); }
};
exports.deleteOffer = async (req, res) => {
  try { await Offer.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }); }
  catch (e) { res.status(500).json({ message: e.message }); }
};
exports.validateCoupon = async (req, res) => {
  try {
    const { code, orderAmount } = req.body;
    const offer = await Offer.findOne({ code: code.toUpperCase(), isActive: true, validFrom: { $lte: new Date() }, validTill: { $gte: new Date() } });
    if (!offer) return res.status(404).json({ message: 'Invalid or expired coupon' });
    if (offer.usageLimit > 0 && offer.usedCount >= offer.usageLimit) return res.status(400).json({ message: 'Coupon usage limit reached' });
    if (orderAmount < offer.minOrderAmount) return res.status(400).json({ message: `Minimum order ₹${offer.minOrderAmount}` });
    let discount = offer.discountType === 'percentage' ? (orderAmount * offer.discountValue) / 100 : offer.discountValue;
    if (offer.maxDiscount > 0 && discount > offer.maxDiscount) discount = offer.maxDiscount;
    res.json({ valid: true, discount: Math.round(discount), offer });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// ========== HOME SECTIONS ==========
exports.getHomeSections = async (req, res) => {
  try { res.json(await HomeSection.find({ isActive: true }).sort({ order: 1 })); }
  catch (e) { res.status(500).json({ message: e.message }); }
};
exports.getAllHomeSections = async (req, res) => {
  try { res.json(await HomeSection.find().sort({ order: 1 })); }
  catch (e) { res.status(500).json({ message: e.message }); }
};
exports.createHomeSection = async (req, res) => {
  try {
    const data = req.body;
    if (typeof data.content === 'string') data.content = JSON.parse(data.content);
    if (typeof data.settings === 'string') data.settings = JSON.parse(data.settings);
    if (typeof data.items === 'string') data.items = JSON.parse(data.items);
    if (req.file) { const r = await uploadToCloudinary(req.file.buffer, 'sumukha-digitals/sections'); data.image = { url: r.url, publicId: r.publicId }; }
    res.status(201).json(await HomeSection.create(data));
  } catch (e) { res.status(500).json({ message: e.message }); }
};
exports.updateHomeSection = async (req, res) => {
  try {
    const section = await HomeSection.findById(req.params.id);
    if (!section) return res.status(404).json({ message: 'Not found' });
    const data = req.body;
    if (typeof data.content === 'string') data.content = JSON.parse(data.content);
    if (typeof data.settings === 'string') data.settings = JSON.parse(data.settings);
    if (typeof data.items === 'string') data.items = JSON.parse(data.items);
    if (req.file) { if (section.image?.publicId) await deleteFromCloudinary(section.image.publicId); const r = await uploadToCloudinary(req.file.buffer, 'sumukha-digitals/sections'); data.image = { url: r.url, publicId: r.publicId }; }
    res.json(await HomeSection.findByIdAndUpdate(req.params.id, data, { new: true }));
  } catch (e) { res.status(500).json({ message: e.message }); }
};
exports.deleteHomeSection = async (req, res) => {
  try {
    const s = await HomeSection.findById(req.params.id);
    if (!s) return res.status(404).json({ message: 'Not found' });
    if (s.image?.publicId) await deleteFromCloudinary(s.image.publicId);
    await HomeSection.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// ========== SEO ==========
exports.getSeoMeta = async (req, res) => {
  try { const s = await SeoMeta.findOne({ page: req.params.page }); res.json(s || {}); }
  catch (e) { res.status(500).json({ message: e.message }); }
};
exports.upsertSeoMeta = async (req, res) => {
  try {
    const data = req.body;
    if (req.file) { const r = await uploadToCloudinary(req.file.buffer, 'sumukha-digitals/seo'); data.ogImage = { url: r.url, publicId: r.publicId }; }
    const s = await SeoMeta.findOneAndUpdate({ page: req.params.page }, { ...data, page: req.params.page }, { new: true, upsert: true });
    res.json(s);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// ========== USERS (Admin) ==========
exports.getAllUsers = async (req, res) => {
  try { res.json(await User.find().select('-password -refreshToken').sort({ createdAt: -1 })); }
  catch (e) { res.status(500).json({ message: e.message }); }
};
exports.updateUser = async (req, res) => {
  try {
    const { role, isActive } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Not found' });
    if (role !== undefined) user.role = role;
    if (isActive !== undefined) user.isActive = isActive;
    await user.save();
    res.json(user);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// ========== DASHBOARD ==========
exports.getDashboardStats = async (req, res) => {
  try {
    const [totalOrders, totalProducts, totalUsers, totalRevenue] = await Promise.all([
      Order.countDocuments(), Product.countDocuments(), User.countDocuments({ role: 'customer' }),
      Order.aggregate([{ $match: { isPaid: true } }, { $group: { _id: null, total: { $sum: '$totalAmount' } } }]),
    ]);
    const recentOrders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 }).limit(10);
    res.json({ totalOrders, totalProducts, totalUsers, totalRevenue: totalRevenue[0]?.total || 0, recentOrders });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// ========== UPLOAD ==========
exports.uploadImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file provided' });
    const folder = req.body.folder || 'sumukha-digitals/general';
    const result = await uploadToCloudinary(req.file.buffer, folder);
    res.json(result);
  } catch (e) { res.status(500).json({ message: e.message }); }
};
