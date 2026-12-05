import { Router } from 'express';
import {
  createNews,
  getAllNews,
  getPublicNews,
  updateNews,
  deleteNews,
  createBlog,
  getAllBlogs,
  getPublicBlogs,
  updateBlog,
  deleteBlog,
  createProject,
  getAllProjects,
  getPublicProjects,
  updateProject,
  deleteProject,
  createPartner,
  getAllPartners,
  getPublicPartners,
  updatePartner,
  deletePartner,
  getPublicSiteContent,
  getAllSiteContent,
  upsertSiteSection,
  restoreSiteSection
} from '../controllers/contentController';
import { authenticate, authorize } from '../middleware/authMiddleware';

const router = Router();

// Public Routes (No auth needed for landing page)
router.get('/public/news', getPublicNews);
router.get('/public/blogs', getPublicBlogs);
router.get('/public/projects', getPublicProjects);
router.get('/public/partners', getPublicPartners);
router.get('/public/site', getPublicSiteContent);

// Protected Admin Routes
router.use(authenticate);

// Full Website CMS (Admin-only)
router.get('/site', authorize('admin'), getAllSiteContent);
router.put('/site/:sectionKey', authorize('admin'), upsertSiteSection);
router.post('/site/:sectionKey/restore/:logId', authorize('admin'), restoreSiteSection);

// News Management
router.get('/news', getAllNews);
router.post('/news', createNews);
router.put('/news/:id', updateNews);
router.delete('/news/:id', deleteNews);

// Blog Management
router.get('/blogs', getAllBlogs);
router.post('/blogs', createBlog);
router.put('/blogs/:id', updateBlog);
router.delete('/blogs/:id', deleteBlog);

// Projects Management
router.get('/projects', getAllProjects);
router.post('/projects', createProject);
router.put('/projects/:id', updateProject);
router.delete('/projects/:id', deleteProject);

// Partners Management
router.get('/partners', getAllPartners);
router.post('/partners', createPartner);
router.put('/partners/:id', updatePartner);
router.delete('/partners/:id', deletePartner);

export default router;
