const express = require('express');
const router = express.Router();
const { 
  getBanners, getAllBanners, createBanner, updateBanner, deleteBanner,
  getActiveOffers, getAllOffers, createOffer, updateOffer, deleteOffer, validateCoupon,
  getHomeSections, getAllHomeSections, createHomeSection, updateHomeSection, deleteHomeSection,
  getSeoMeta, upsertSeoMeta,
  getAllUsers, updateUser,
  getDashboardStats,
  uploadImage
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

// Public routes for home/SEO
router.get('/banners', getBanners);
router.get('/offers/active', getActiveOffers);
router.post('/offers/validate', validateCoupon);
router.get('/sections', getHomeSections);
router.get('/seo/:page', getSeoMeta);

// Protected Admin routes
router.use(protect, admin);

router.get('/dashboard/stats', getDashboardStats);

router.get('/banners/all', getAllBanners);
router.post('/banners', upload.fields([{ name: 'image', maxCount: 1 }, { name: 'mobileImage', maxCount: 1 }]), createBanner);
router.put('/banners/:id', upload.fields([{ name: 'image', maxCount: 1 }, { name: 'mobileImage', maxCount: 1 }]), updateBanner);
router.delete('/banners/:id', deleteBanner);

router.get('/offers/all', getAllOffers);
router.post('/offers', createOffer);
router.put('/offers/:id', updateOffer);
router.delete('/offers/:id', deleteOffer);

router.get('/sections/all', getAllHomeSections);
router.post('/sections', upload.single('image'), createHomeSection);
router.put('/sections/:id', upload.single('image'), updateHomeSection);
router.delete('/sections/:id', deleteHomeSection);

router.post('/seo/:page', upload.single('ogImage'), upsertSeoMeta);

router.get('/users/all', getAllUsers);
router.put('/users/:id', updateUser);

router.post('/upload', upload.single('image'), uploadImage);

module.exports = router;
