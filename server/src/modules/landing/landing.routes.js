import { Router } from 'express';
import { prisma } from '../../config/db.js';

const router = Router();

/**
 * GET /api/v1/landing/overview
 * Public endpoint powering the Starting / Landing Page with placement stats,
 * featured hiring companies, and subject counts.
 */
router.get('/overview', async (_req, res, next) => {
  try {
    const [companiesCount, questionsCount, subjects, featuredCompanies] = await Promise.all([
      prisma.company.count(),
      prisma.question.count(),
      prisma.subject.findMany({
        orderBy: { name: 'asc' },
        include: {
          _count: { select: { questions: true } },
        },
      }),
      prisma.company.findMany({
        where: { isFeatured: true },
        orderBy: { name: 'asc' },
        take: 6,
        include: {
          _count: { select: { questions: true } },
        },
      }),
    ]);

    res.json({
      stats: {
        totalCompanies: companiesCount,
        totalQuestions: questionsCount,
        totalSubjects: subjects.length,
        avgRounds: 4,
      },
      featuredCompanies: featuredCompanies.map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        industry: c.industry,
        description: c.description,
        hiringProcess: c.hiringProcess,
        rolesOffered: c.rolesOffered,
        avgPackageRange: c.avgPackageRange,
        difficultyLevel: c.difficultyLevel,
        questionCount: c._count.questions,
      })),
      subjects: subjects.map((s) => ({
        id: s.id,
        name: s.name,
        slug: s.slug,
        description: s.description,
        questionCount: s._count.questions,
      })),
    });
  } catch (err) {
    next(err);
  }
});

export default router;
