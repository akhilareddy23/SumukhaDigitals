const mongoose = require('mongoose');

const bannerSchema = new mongoose.Schema(
  {
    title: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    image: {
      url: { type: String, required: true },
      publicId: { type: String, required: true },
    },
    mobileImage: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
    },
    link: { type: String, default: '/' },
    buttonText: { type: String, default: 'Shop Now' },
    textColor: { type: String, default: '#ffffff' },
    overlayOpacity: { type: Number, default: 0.3, min: 0, max: 1 },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Banner', bannerSchema);
