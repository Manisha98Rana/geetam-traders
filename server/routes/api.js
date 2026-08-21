const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

const authController = require('../controllers/authController');
const productController = require('../controllers/productController');
const categoryController = require('../controllers/categoryController');
const dealerController = require('../controllers/dealerController');
const certificationController = require('../controllers/certificationController');
const galleryController = require('../controllers/galleryController');
const enquiryController = require('../controllers/enquiryController');
const dealerAppController = require('../controllers/dealerAppController');
const contactController = require('../controllers/contactController');
const settingController = require('../controllers/settingController');

// 1. Auth Routes
router.post('/auth/login', authController.login);
router.get('/auth/me', authenticateToken, authController.getMe);
router.post('/auth/change-password', authenticateToken, authController.changePassword);

// 2. Products Routes
router.get('/products', productController.getProducts);
router.get('/products/:slug', productController.getProductBySlug);
router.post('/products', authenticateToken, requireAdmin, upload.single('main_image'), productController.createProduct);
router.put('/products/:id', authenticateToken, requireAdmin, upload.single('main_image'), productController.updateProduct);
router.delete('/products/:id', authenticateToken, requireAdmin, productController.deleteProduct);
router.patch('/products/:id/featured', authenticateToken, requireAdmin, productController.toggleFeatured);
router.patch('/products/:id/status', authenticateToken, requireAdmin, productController.toggleStatus);

// 3. Categories Routes
router.get('/categories', categoryController.getCategories);
router.get('/categories/:slug', categoryController.getCategoryBySlug);
router.post('/categories', authenticateToken, requireAdmin, upload.single('image'), categoryController.createCategory);
router.put('/categories/:id', authenticateToken, requireAdmin, upload.single('image'), categoryController.updateCategory);
router.delete('/categories/:id', authenticateToken, requireAdmin, categoryController.deleteCategory);

// 4. Dealers Routes
router.get('/dealers', dealerController.getDealers);
router.get('/dealers/:id', dealerController.getDealerById);
router.post('/dealers', authenticateToken, requireAdmin, upload.single('logo'), dealerController.createDealer);
router.put('/dealers/:id', authenticateToken, requireAdmin, upload.single('logo'), dealerController.updateDealer);
router.delete('/dealers/:id', authenticateToken, requireAdmin, dealerController.deleteDealer);

// 5. Certifications Routes
router.get('/certifications', certificationController.getCertifications);
router.post('/certifications', authenticateToken, requireAdmin, upload.single('certificate_image'), certificationController.createCertification);
router.put('/certifications/:id', authenticateToken, requireAdmin, upload.single('certificate_image'), certificationController.updateCertification);
router.delete('/certifications/:id', authenticateToken, requireAdmin, certificationController.deleteCertification);

// 6. Gallery Routes
router.get('/gallery', galleryController.getGalleryItems);
router.post('/gallery', authenticateToken, requireAdmin, upload.single('image_path'), galleryController.createGalleryItem);
router.put('/gallery/:id', authenticateToken, requireAdmin, upload.single('image_path'), galleryController.updateGalleryItem);
router.delete('/gallery/:id', authenticateToken, requireAdmin, galleryController.deleteGalleryItem);

// 7. Enquiries / Quote Requests
router.post('/enquiries', enquiryController.createEnquiry);
router.get('/enquiries', authenticateToken, requireAdmin, enquiryController.getEnquiries);
router.put('/enquiries/:id/status', authenticateToken, requireAdmin, enquiryController.updateEnquiryStatus);
router.delete('/enquiries/:id', authenticateToken, requireAdmin, enquiryController.deleteEnquiry);

// 8. Dealer Applications
router.post('/dealer-applications', dealerAppController.submitApplication);
router.get('/dealer-applications', authenticateToken, requireAdmin, dealerAppController.getApplications);
router.put('/dealer-applications/:id/status', authenticateToken, requireAdmin, dealerAppController.updateApplicationStatus);
router.delete('/dealer-applications/:id', authenticateToken, requireAdmin, dealerAppController.deleteApplication);

// 9. Contact Messages
router.post('/contact', contactController.submitContact);
router.get('/contact', authenticateToken, requireAdmin, contactController.getMessages);
router.put('/contact/:id/status', authenticateToken, requireAdmin, contactController.updateMessageStatus);
router.delete('/contact/:id', authenticateToken, requireAdmin, contactController.deleteMessage);

// 10. Dashboard Stats & Settings
router.get('/settings/stats', authenticateToken, requireAdmin, settingController.getStats);
router.get('/settings', settingController.getSettings);
router.post('/settings', authenticateToken, requireAdmin, settingController.updateSettings);

module.exports = router;
