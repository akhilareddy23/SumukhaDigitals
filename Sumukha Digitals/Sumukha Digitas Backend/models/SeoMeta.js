const mongoose = require('mongoose');

const seoMetaSchema = new mongoose.Schema(
  {
    page: { type: String, required: true, unique: true }, // 'home', 'shop', 'about', 'contact'
    title: { type: String, default: '' },
    description: { type: String, default: '' },
    keywords: [{ type: String }],
    ogImage: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SeoMeta', seoMetaSchema);
