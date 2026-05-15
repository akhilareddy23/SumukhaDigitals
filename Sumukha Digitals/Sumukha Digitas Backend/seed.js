require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Category = require('./models/Category');
const Product = require('./models/Product');
const Banner = require('./models/Banner');
const HomeSection = require('./models/HomeSection');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to DB for seeding...');

    // Clear existing data
    await Promise.all([
      User.deleteMany(),
      Category.deleteMany(),
      Product.deleteMany(),
      Banner.deleteMany(),
      HomeSection.deleteMany(),
    ]);

    // Create Admin
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@sumukha.com',
      password: 'adminpassword123',
      role: 'admin',
    });
    console.log('Admin created: admin@sumukha.com / adminpassword123');

    // Create Categories
    const categories = await Category.insertMany([
      { name: 'Business Cards', slug: 'business-cards', order: 1, image: { url: 'https://images.unsplash.com/photo-1586075010633-de44f747c8d3?q=80&w=1000', publicId: 'seed/cat1' } },
      { name: 'Marketing Materials', slug: 'marketing', order: 2, image: { url: 'https://images.unsplash.com/photo-1562654501-a0ccc0af3fb1?q=80&w=1000', publicId: 'seed/cat2' } },
      { name: 'Banners & Signs', slug: 'banners', order: 3, image: { url: 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e03a?q=80&w=1000', publicId: 'seed/cat3' } },
    ]);

    // Create Products
    await Product.insertMany([
      {
        name: 'Premium Matte Business Cards',
        slug: 'premium-matte-business-cards',
        category: categories[0]._id,
        price: 499,
        compareAtPrice: 699,
        images: [{ url: 'https://images.unsplash.com/photo-1586075010633-de44f747c8d3?q=80&w=800', publicId: 'seed/p1' }],
        isFeatured: true,
        description: 'High quality matte finish cards for a professional look.',
      },
      {
        name: 'A5 Glossy Brochures',
        slug: 'a5-glossy-brochures',
        category: categories[1]._id,
        price: 1299,
        compareAtPrice: 1599,
        images: [{ url: 'https://images.unsplash.com/photo-1562654501-a0ccc0af3fb1?q=80&w=800', publicId: 'seed/p2' }],
        isFeatured: true,
        description: 'Vibrant glossy brochures to showcase your brand.',
      },
      {
        name: 'Vinyl Outdoor Banner',
        slug: 'vinyl-outdoor-banner',
        category: categories[2]._id,
        price: 2499,
        compareAtPrice: 2999,
        images: [{ url: 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e03a?q=80&w=800', publicId: 'seed/p3' }],
        isFeatured: true,
        description: 'Durable weather-resistant banners for maximum visibility.',
      },
      {
        name: 'Square Product Stickers',
        slug: 'square-product-stickers',
        category: categories[1]._id,
        price: 199,
        compareAtPrice: 249,
        images: [{ url: 'https://images.unsplash.com/photo-1572375927083-503463a557c1?q=80&w=800', publicId: 'seed/p4' }],
        isFeatured: true,
        description: 'Custom stickers for your product packaging.',
      },
    ]);

    // Create Banner
    await Banner.create({
      title: 'Precision Printing. Premium Results.',
      subtitle: 'From concept to creation, we deliver excellence in every pixel and paper fiber.',
      image: { url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2000', publicId: 'seed/b1' },
      order: 1,
    });

    console.log('Seeding complete!');
    process.exit();
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedData();
