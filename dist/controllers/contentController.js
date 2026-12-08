"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.restoreSiteSection = exports.upsertSiteSection = exports.getAllSiteContent = exports.getPublicSiteContent = exports.deletePartner = exports.updatePartner = exports.getPublicPartners = exports.getAllPartners = exports.createPartner = exports.deleteProject = exports.updateProject = exports.getPublicProjects = exports.getAllProjects = exports.createProject = exports.deleteBlog = exports.updateBlog = exports.getPublicBlogs = exports.getAllBlogs = exports.createBlog = exports.deleteNews = exports.updateNews = exports.getPublicNews = exports.getAllNews = exports.createNews = void 0;
const prisma_1 = __importDefault(require("../utils/prisma"));
const s3_1 = require("../utils/s3");
// News Controllers
const createNews = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { title, shortDescription, fullContent, image, author, status } = req.body;
        // Upload image to Cloudinary if provided as base64
        let imageUrl = image;
        if (image && image.startsWith('data:image')) {
            imageUrl = yield (0, s3_1.uploadImage)(image);
        }
        const news = yield prisma_1.default.news.create({
            data: {
                title,
                shortDescription,
                fullContent,
                image: imageUrl,
                author,
                status: status || 'published',
                publishedAt: new Date(),
            },
        });
        res.status(201).json(news);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.createNews = createNews;
const getAllNews = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const news = yield prisma_1.default.news.findMany({
            orderBy: { publishedAt: 'desc' },
        });
        res.json(news);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.getAllNews = getAllNews;
const getPublicNews = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const news = yield prisma_1.default.news.findMany({
            where: { status: 'published' },
            orderBy: { publishedAt: 'desc' },
        });
        res.json(news);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.getPublicNews = getPublicNews;
const updateNews = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const _a = req.body, { image } = _a, updateData = __rest(_a, ["image"]);
        let imageUrl = image;
        if (image && image.startsWith('data:image')) {
            imageUrl = yield (0, s3_1.uploadImage)(image);
        }
        const news = yield prisma_1.default.news.update({
            where: { id: parseInt(id) },
            data: Object.assign(Object.assign({}, updateData), { image: imageUrl }),
        });
        res.json(news);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.updateNews = updateNews;
const deleteNews = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        yield prisma_1.default.news.delete({
            where: { id: parseInt(id) },
        });
        res.json({ message: 'News deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.deleteNews = deleteNews;
// Blog Controllers
const createBlog = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { title, category, blogText, image, author, status } = req.body;
        let imageUrl = image;
        if (image && image.startsWith('data:image')) {
            imageUrl = yield (0, s3_1.uploadImage)(image);
        }
        const blog = yield prisma_1.default.blog.create({
            data: {
                title,
                category,
                blogText,
                image: imageUrl,
                author,
                status: status || 'published',
                publishedAt: new Date(),
            },
        });
        res.status(201).json(blog);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.createBlog = createBlog;
const getAllBlogs = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const blogs = yield prisma_1.default.blog.findMany({
            where: {
                OR: [{ category: null }, { category: { notIn: ['project', 'partner'] } }],
            },
            orderBy: { publishedAt: 'desc' },
        });
        res.json(blogs);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.getAllBlogs = getAllBlogs;
const getPublicBlogs = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const blogs = yield prisma_1.default.blog.findMany({
            where: {
                status: 'published',
                OR: [{ category: null }, { category: { notIn: ['project', 'partner'] } }],
            },
            orderBy: { publishedAt: 'desc' },
        });
        res.json(blogs);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.getPublicBlogs = getPublicBlogs;
const updateBlog = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const _a = req.body, { image } = _a, updateData = __rest(_a, ["image"]);
        let imageUrl = image;
        if (image && image.startsWith('data:image')) {
            imageUrl = yield (0, s3_1.uploadImage)(image);
        }
        const blog = yield prisma_1.default.blog.update({
            where: { id: parseInt(id) },
            data: Object.assign(Object.assign({}, updateData), { image: imageUrl }),
        });
        res.json(blog);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.updateBlog = updateBlog;
const deleteBlog = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        yield prisma_1.default.blog.delete({
            where: { id: parseInt(id) },
        });
        res.json({ message: 'Blog deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.deleteBlog = deleteBlog;
// Projects & Partners Controllers (stored via prisma.blog category='project'|'partner')
const createCategorizedContent = (category) => (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { title, blogText, fullContent, shortDescription, image, author, status } = req.body;
        let imageUrl = image;
        if (image && image.startsWith('data:image')) {
            imageUrl = yield (0, s3_1.uploadImage)(image);
        }
        const item = yield prisma_1.default.blog.create({
            data: {
                title,
                category,
                blogText: blogText || fullContent || shortDescription || '',
                image: imageUrl,
                author: author || null,
                status: status || 'published',
                publishedAt: new Date(),
            },
        });
        res.status(201).json(item);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
const getAllCategorizedContent = (category) => (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const items = yield prisma_1.default.blog.findMany({
            where: { category },
            orderBy: { publishedAt: 'desc' },
        });
        res.json(items);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
const getPublicCategorizedContent = (category) => (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const items = yield prisma_1.default.blog.findMany({
            where: { category, status: 'published' },
            orderBy: { publishedAt: 'desc' },
        });
        res.json(items);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.createProject = createCategorizedContent('project');
exports.getAllProjects = getAllCategorizedContent('project');
exports.getPublicProjects = getPublicCategorizedContent('project');
exports.updateProject = exports.updateBlog;
exports.deleteProject = exports.deleteBlog;
exports.createPartner = createCategorizedContent('partner');
exports.getAllPartners = getAllCategorizedContent('partner');
exports.getPublicPartners = getPublicCategorizedContent('partner');
exports.updatePartner = exports.updateBlog;
exports.deletePartner = exports.deleteBlog;
// ============================================================
// FULL WEBSITE CONTENT MANAGEMENT (DB-Only, Admin-Restricted)
// ============================================================
const ALLOWED_SECTION_KEYS = [
    'hero',
    'about',
    'analytics',
    'services',
    'projects',
    'partners',
    'cta',
    'contact',
];
const ALLOWED_STATUSES = ['published', 'draft', 'hidden'];
function sanitizeString(val) {
    return val
        .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
        .replace(/javascript:/gi, '');
}
function sanitizeAndUploadImages(input) {
    return __awaiter(this, void 0, void 0, function* () {
        if (typeof input === 'string') {
            if (input.startsWith('data:image/')) {
                const approxBytes = Math.ceil((input.length * 3) / 4);
                if (approxBytes > 5 * 1024 * 1024) {
                    throw new Error('Image exceeds maximum 5MB limit');
                }
                return yield (0, s3_1.uploadImage)(input);
            }
            if (input.startsWith('data:')) {
                throw new Error('Unsupported media format. Only images are allowed.');
            }
            return sanitizeString(input);
        }
        if (Array.isArray(input)) {
            const out = [];
            for (const item of input) {
                out.push(yield sanitizeAndUploadImages(item));
            }
            return out;
        }
        if (input && typeof input === 'object') {
            const out = {};
            for (const [k, v] of Object.entries(input)) {
                out[k] = yield sanitizeAndUploadImages(v);
            }
            return out;
        }
        return input;
    });
}
const getPublicSiteContent = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const rows = yield prisma_1.default.siteContentSection.findMany({
            orderBy: { id: 'asc' },
        });
        const sections = {};
        const hiddenSections = [];
        for (const row of rows) {
            if (row.status !== 'published') {
                hiddenSections.push(row.sectionKey);
                continue;
            }
            try {
                sections[row.sectionKey] = {
                    title: row.title,
                    content: JSON.parse(row.contentJson),
                    updatedAt: row.updatedAt,
                };
            }
            catch (_a) {
                // Ignore malformed JSON row
            }
        }
        res.json({ success: true, sections, hiddenSections });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.getPublicSiteContent = getPublicSiteContent;
const getAllSiteContent = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const [rows, auditLogs] = yield Promise.all([
            prisma_1.default.siteContentSection.findMany({ orderBy: { id: 'asc' } }),
            prisma_1.default.siteContentAuditLog.findMany({
                orderBy: { createdAt: 'desc' },
                take: 50,
            }),
        ]);
        const sections = rows.map((row) => {
            let parsed = {};
            try {
                parsed = JSON.parse(row.contentJson);
            }
            catch (_a) {
                parsed = {};
            }
            return {
                id: row.id,
                sectionKey: row.sectionKey,
                title: row.title,
                content: parsed,
                status: row.status,
                updatedById: row.updatedById,
                updatedByName: row.updatedByName,
                updatedAt: row.updatedAt,
            };
        });
        res.json({ success: true, sections, auditLogs });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.getAllSiteContent = getAllSiteContent;
const upsertSiteSection = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d, _e, _f, _g;
    try {
        const { sectionKey } = req.params;
        if (!ALLOWED_SECTION_KEYS.includes(sectionKey)) {
            return res.status(400).json({ error: `Invalid sectionKey: ${sectionKey}` });
        }
        const { title, content, status } = req.body;
        if (content === undefined || content === null || typeof content !== 'object') {
            return res.status(400).json({ error: 'Valid content object is required' });
        }
        const nextStatus = status && ALLOWED_STATUSES.includes(status) ? status : 'published';
        const sanitizedContent = yield sanitizeAndUploadImages(content);
        const newJson = JSON.stringify(sanitizedContent);
        const adminUser = ((_a = req.user) === null || _a === void 0 ? void 0 : _a.id)
            ? yield prisma_1.default.user.findUnique({
                where: { id: req.user.id },
                select: { id: true, name: true, email: true },
            })
            : null;
        const adminName = (adminUser === null || adminUser === void 0 ? void 0 : adminUser.name) || (adminUser === null || adminUser === void 0 ? void 0 : adminUser.email) || 'Administrator';
        const existing = yield prisma_1.default.siteContentSection.findUnique({
            where: { sectionKey },
        });
        const saved = yield prisma_1.default.siteContentSection.upsert({
            where: { sectionKey },
            update: {
                title: title ? sanitizeString(String(title)) : (existing === null || existing === void 0 ? void 0 : existing.title) || sectionKey,
                contentJson: newJson,
                status: nextStatus,
                updatedById: (_c = (_b = req.user) === null || _b === void 0 ? void 0 : _b.id) !== null && _c !== void 0 ? _c : null,
                updatedByName: adminName,
            },
            create: {
                sectionKey,
                title: title ? sanitizeString(String(title)) : sectionKey,
                contentJson: newJson,
                status: nextStatus,
                updatedById: (_e = (_d = req.user) === null || _d === void 0 ? void 0 : _d.id) !== null && _e !== void 0 ? _e : null,
                updatedByName: adminName,
            },
        });
        const action = existing && existing.status !== nextStatus
            ? nextStatus === 'published'
                ? 'publish'
                : 'hide'
            : existing
                ? 'update'
                : 'create';
        yield prisma_1.default.siteContentAuditLog.create({
            data: {
                sectionKey,
                action,
                previousJson: (existing === null || existing === void 0 ? void 0 : existing.contentJson) || null,
                newJson,
                adminId: (_g = (_f = req.user) === null || _f === void 0 ? void 0 : _f.id) !== null && _g !== void 0 ? _g : null,
                adminName,
            },
        });
        res.json({
            success: true,
            section: Object.assign(Object.assign({}, saved), { content: sanitizedContent }),
        });
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
});
exports.upsertSiteSection = upsertSiteSection;
const restoreSiteSection = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d, _e;
    try {
        const { sectionKey, logId } = req.params;
        const log = yield prisma_1.default.siteContentAuditLog.findUnique({
            where: { id: Number(logId) },
        });
        if (!log || log.sectionKey !== sectionKey || !log.previousJson) {
            return res.status(404).json({ error: 'Recoverable history version not found' });
        }
        const adminUser = ((_a = req.user) === null || _a === void 0 ? void 0 : _a.id)
            ? yield prisma_1.default.user.findUnique({
                where: { id: req.user.id },
                select: { id: true, name: true, email: true },
            })
            : null;
        const adminName = (adminUser === null || adminUser === void 0 ? void 0 : adminUser.name) || (adminUser === null || adminUser === void 0 ? void 0 : adminUser.email) || 'Administrator';
        const current = yield prisma_1.default.siteContentSection.findUnique({ where: { sectionKey } });
        const restored = yield prisma_1.default.siteContentSection.update({
            where: { sectionKey },
            data: {
                contentJson: log.previousJson,
                updatedById: (_c = (_b = req.user) === null || _b === void 0 ? void 0 : _b.id) !== null && _c !== void 0 ? _c : null,
                updatedByName: adminName,
            },
        });
        yield prisma_1.default.siteContentAuditLog.create({
            data: {
                sectionKey,
                action: 'restore',
                previousJson: (current === null || current === void 0 ? void 0 : current.contentJson) || null,
                newJson: log.previousJson,
                adminId: (_e = (_d = req.user) === null || _d === void 0 ? void 0 : _d.id) !== null && _e !== void 0 ? _e : null,
                adminName,
            },
        });
        res.json({
            success: true,
            section: Object.assign(Object.assign({}, restored), { content: JSON.parse(restored.contentJson) }),
        });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.restoreSiteSection = restoreSiteSection;
