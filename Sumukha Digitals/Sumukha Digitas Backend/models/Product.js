const mongoose = require('mongoose');

const variantOptionSchema = new mongoose.Schema({
  label: { type: String, required: true },
  priceModifier: { type: Number, default: 0 },
});

const variantSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g., "Size", "Paper Type", "Quantity Pack"
  options: [variantOptionSchema],
});

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, default: '' },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, default: '' },
    shortDescription: { type: String, default: '' },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    images: [
      {
        url: { type: String, required: true },
        publicId: { type: String, required: true },
        alt: { type: String, default: '' },
      },
    ],
    price: { type: Number, required: true, min: 0 },
    compareAtPrice: { type: Number, default: 0 },
    variants: [variantSchema],
    minOrderQty: { type: Number, default: 1 },
    specifications: [
      {
        key: { type: String },
        value: { type: String },
      },
    ],
    tags: [{ type: String }],
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    stock: { type: Number, default: 0 },
    reviews: [reviewSchema],
    rating: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },
    seo: {
      title: { type: String, default: '' },
      description: { type: String, default: '' },
      keywords: [{ type: String }],
    },
  },
  { timestamps: true }
);

// Index for search
productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ category: 1, price: 1 });
productSchema.index({ isFeatured: 1 });

module.exports = mongoose.model('Product', productSchema);
