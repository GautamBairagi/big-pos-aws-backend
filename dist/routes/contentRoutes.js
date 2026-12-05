"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const contentController_1 = require("../controllers/contentController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = (0, express_1.Router)();
// Public Routes (No auth needed for landing page)
router.get('/public/news', contentController_1.getPublicNews);
router.get('/public/blogs', contentController_1.getPublicBlogs);
router.get('/public/projects', contentController_1.getPublicProjects);
router.get('/public/partners', contentController_1.getPublicPartners);
router.get('/public/site', contentController_1.getPublicSiteContent);
// Protected Admin Routes
router.use(authMiddleware_1.authenticate);
// Full Website CMS (Admin-only)
router.get('/site', (0, authMiddleware_1.authorize)('admin'), contentController_1.getAllSiteContent);
router.put('/site/:sectionKey', (0, authMiddleware_1.authorize)('admin'), contentController_1.upsertSiteSection);
router.post('/site/:sectionKey/restore/:logId', (0, authMiddleware_1.authorize)('admin'), contentController_1.restoreSiteSection);
// News Management
router.get('/news', contentController_1.getAllNews);
router.post('/news', contentController_1.createNews);
router.put('/news/:id', contentController_1.updateNews);
router.delete('/news/:id', contentController_1.deleteNews);
// Blog Management
router.get('/blogs', contentController_1.getAllBlogs);
router.post('/blogs', contentController_1.createBlog);
router.put('/blogs/:id', contentController_1.updateBlog);
router.delete('/blogs/:id', contentController_1.deleteBlog);
// Projects Management
router.get('/projects', contentController_1.getAllProjects);
router.post('/projects', contentController_1.createProject);
router.put('/projects/:id', contentController_1.updateProject);
router.delete('/projects/:id', contentController_1.deleteProject);
// Partners Management
router.get('/partners', contentController_1.getAllPartners);
router.post('/partners', contentController_1.createPartner);
router.put('/partners/:id', contentController_1.updatePartner);
router.delete('/partners/:id', contentController_1.deletePartner);
exports.default = router;
