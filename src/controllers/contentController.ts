import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { uploadImage } from '../utils/s3';
import { AuthRequest } from '../middleware/authMiddleware';

// News Controllers
export const createNews = async (req: Request, res: Response) => {
  try {
    const { title, shortDescription, fullContent, image, author, status } = req.body;

    // Upload image to Cloudinary if provided as base64
    let imageUrl = image;
    if (image && image.startsWith('data:image')) {
      imageUrl = await uploadImage(image);
    }

    const news = await prisma.news.create({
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
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllNews = async (req: Request, res: Response) => {
  try {
    const news = await prisma.news.findMany({
      orderBy: { publishedAt: 'desc' },
    });
    res.json(news);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getPublicNews = async (req: Request, res: Response) => {
  try {
    const news = await prisma.news.findMany({
      where: { status: 'published' },
      orderBy: { publishedAt: 'desc' },
    });
    res.json(news);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateNews = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { image, ...updateData } = req.body;

    let imageUrl = image;
    if (image && image.startsWith('data:image')) {
      imageUrl = await uploadImage(image);
    }

    const news = await prisma.news.update({
      where: { id: parseInt(id) },
      data: {
        ...updateData,
        image: imageUrl,
      },
    });
    res.json(news);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteNews = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.news.delete({
      where: { id: parseInt(id) },
    });
    res.json({ message: 'News deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Blog Controllers
export const createBlog = async (req: Request, res: Response) => {
  try {
    const { title, category, blogText, image, author, status } = req.body;

    let imageUrl = image;
    if (image && image.startsWith('data:image')) {
      imageUrl = await uploadImage(image);
    }

    const blog = await prisma.blog.create({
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
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllBlogs = async (req: Request, res: Response) => {
  try {
    const blogs = await prisma.blog.findMany({
      where: {
        OR: [{ category: null }, { category: { notIn: ['project', 'partner'] } }],
      },
      orderBy: { publishedAt: 'desc' },
    });
    res.json(blogs);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getPublicBlogs = async (req: Request, res: Response) => {
  try {
    const blogs = await prisma.blog.findMany({
      where: {
        status: 'published',
        OR: [{ category: null }, { category: { notIn: ['project', 'partner'] } }],
      },
      orderBy: { publishedAt: 'desc' },
    });
    res.json(blogs);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateBlog = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { image, ...updateData } = req.body;

    let imageUrl = image;
    if (image && image.startsWith('data:image')) {
      imageUrl = await uploadImage(image);
    }

    const blog = await prisma.blog.update({
      where: { id: parseInt(id) },
      data: {
        ...updateData,
        image: imageUrl,
      },
    });
    res.json(blog);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteBlog = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.blog.delete({
      where: { id: parseInt(id) },
    });
    res.json({ message: 'Blog deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Projects & Partners Controllers (stored via prisma.blog category='project'|'partner')
const createCategorizedContent = (category: 'project' | 'partner') => async (req: Request, res: Response) => {
  try {
    const { title, blogText, fullContent, shortDescription, image, author, status } = req.body;
    let imageUrl = image;
    if (image && image.startsWith('data:image')) {
      imageUrl = await uploadImage(image);
    }
    const item = await prisma.blog.create({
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
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

const getAllCategorizedContent = (category: 'project' | 'partner') => async (req: Request, res: Response) => {
  try {
    const items = await prisma.blog.findMany({
      where: { category },
      orderBy: { publishedAt: 'desc' },
    });
    res.json(items);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

const getPublicCategorizedContent = (category: 'project' | 'partner') => async (req: Request, res: Response) => {
  try {
    const items = await prisma.blog.findMany({
      where: { category, status: 'published' },
      orderBy: { publishedAt: 'desc' },
    });
    res.json(items);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createProject = createCategorizedContent('project');
export const getAllProjects = getAllCategorizedContent('project');
export const getPublicProjects = getPublicCategorizedContent('project');
export const updateProject = updateBlog;
export const deleteProject = deleteBlog;

export const createPartner = createCategorizedContent('partner');
export const getAllPartners = getAllCategorizedContent('partner');
export const getPublicPartners = getPublicCategorizedContent('partner');
export const updatePartner = updateBlog;
export const deletePartner = deleteBlog;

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
] as const;

const ALLOWED_STATUSES = ['published', 'draft', 'hidden'] as const;

function sanitizeString(val: string): string {
  return val
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/javascript:/gi, '');
}

async function sanitizeAndUploadImages(input: any): Promise<any> {
  if (typeof input === 'string') {
    if (input.startsWith('data:image/')) {
      const approxBytes = Math.ceil((input.length * 3) / 4);
      if (approxBytes > 5 * 1024 * 1024) {
        throw new Error('Image exceeds maximum 5MB limit');
      }
      return await uploadImage(input);
    }
    if (input.startsWith('data:')) {
      throw new Error('Unsupported media format. Only images are allowed.');
    }
    return sanitizeString(input);
  }
  if (Array.isArray(input)) {
    const out = [];
    for (const item of input) {
      out.push(await sanitizeAndUploadImages(item));
    }
    return out;
  }
  if (input && typeof input === 'object') {
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(input)) {
      out[k] = await sanitizeAndUploadImages(v);
    }
    return out;
  }
  return input;
}

export const getPublicSiteContent = async (req: Request, res: Response) => {
  try {
    const rows = await prisma.siteContentSection.findMany({
      orderBy: { id: 'asc' },
    });

    const sections: Record<string, any> = {};
    const hiddenSections: string[] = [];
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
      } catch {
        // Ignore malformed JSON row
      }
    }

    res.json({ success: true, sections, hiddenSections });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllSiteContent = async (req: AuthRequest, res: Response) => {
  try {
    const [rows, auditLogs] = await Promise.all([
      prisma.siteContentSection.findMany({ orderBy: { id: 'asc' } }),
      prisma.siteContentAuditLog.findMany({
        orderBy: { createdAt: 'desc' },
        take: 50,
      }),
    ]);

    const sections = rows.map((row) => {
      let parsed: any = {};
      try {
        parsed = JSON.parse(row.contentJson);
      } catch {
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
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const upsertSiteSection = async (req: AuthRequest, res: Response) => {
  try {
    const { sectionKey } = req.params;
    if (!ALLOWED_SECTION_KEYS.includes(sectionKey as any)) {
      return res.status(400).json({ error: `Invalid sectionKey: ${sectionKey}` });
    }

    const { title, content, status } = req.body;
    if (content === undefined || content === null || typeof content !== 'object') {
      return res.status(400).json({ error: 'Valid content object is required' });
    }

    const nextStatus = status && ALLOWED_STATUSES.includes(status) ? status : 'published';
    const sanitizedContent = await sanitizeAndUploadImages(content);
    const newJson = JSON.stringify(sanitizedContent);

    const adminUser = req.user?.id
      ? await prisma.user.findUnique({
          where: { id: req.user.id },
          select: { id: true, name: true, email: true },
        })
      : null;
    const adminName = adminUser?.name || adminUser?.email || 'Administrator';

    const existing = await prisma.siteContentSection.findUnique({
      where: { sectionKey },
    });

    const saved = await prisma.siteContentSection.upsert({
      where: { sectionKey },
      update: {
        title: title ? sanitizeString(String(title)) : existing?.title || sectionKey,
        contentJson: newJson,
        status: nextStatus,
        updatedById: req.user?.id ?? null,
        updatedByName: adminName,
      },
      create: {
        sectionKey,
        title: title ? sanitizeString(String(title)) : sectionKey,
        contentJson: newJson,
        status: nextStatus,
        updatedById: req.user?.id ?? null,
        updatedByName: adminName,
      },
    });

    const action =
      existing && existing.status !== nextStatus
        ? nextStatus === 'published'
          ? 'publish'
          : 'hide'
        : existing
          ? 'update'
          : 'create';

    await prisma.siteContentAuditLog.create({
      data: {
        sectionKey,
        action,
        previousJson: existing?.contentJson || null,
        newJson,
        adminId: req.user?.id ?? null,
        adminName,
      },
    });

    res.json({
      success: true,
      section: {
        ...saved,
        content: sanitizedContent,
      },
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const restoreSiteSection = async (req: AuthRequest, res: Response) => {
  try {
    const { sectionKey, logId } = req.params;
    const log = await prisma.siteContentAuditLog.findUnique({
      where: { id: Number(logId) },
    });

    if (!log || log.sectionKey !== sectionKey || !log.previousJson) {
      return res.status(404).json({ error: 'Recoverable history version not found' });
    }

    const adminUser = req.user?.id
      ? await prisma.user.findUnique({
          where: { id: req.user.id },
          select: { id: true, name: true, email: true },
        })
      : null;
    const adminName = adminUser?.name || adminUser?.email || 'Administrator';

    const current = await prisma.siteContentSection.findUnique({ where: { sectionKey } });
    const restored = await prisma.siteContentSection.update({
      where: { sectionKey },
      data: {
        contentJson: log.previousJson,
        updatedById: req.user?.id ?? null,
        updatedByName: adminName,
      },
    });

    await prisma.siteContentAuditLog.create({
      data: {
        sectionKey,
        action: 'restore',
        previousJson: current?.contentJson || null,
        newJson: log.previousJson,
        adminId: req.user?.id ?? null,
        adminName,
      },
    });

    res.json({
      success: true,
      section: {
        ...restored,
        content: JSON.parse(restored.contentJson),
      },
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
