const mongoose = require('mongoose');

const homeSectionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: [
        'featured_products',
        'category_grid',
        'promo_banner',
        'testimonials',
        'text_with_image',
        'newsletter',
        'custom_html',
      ],
      required: true,
    },
    title: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    content: { type: mongoose.Schema.Types.Mixed, default: {} },
    image: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
    },
    items: [{ type: mongoose.Schema.Types.ObjectId, refPath: 'itemModel' }],
    itemModel: { type: String, enum: ['Product', 'Category'], default: 'Product' },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    settings: {
      columns: { type: Number, default: 4 },
      backgroundColor: { type: String, default: '#ffffff' },
      textColor: { type: String, default: '#1a1a1a' },
      layout: { type: String, default: 'default' },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('HomeSection', homeSectionSchema);
