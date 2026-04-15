const prisma = require('../config/database');
const { success, failure } = require('../utils/responseHandler');

async function getFeed(req, res) {
  try {
    const posts = await prisma.studioPost.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
      include: { user: true },
    });

    return success(
      res,
      posts.map((post) => ({
        id: post.id,
        content: post.content,
        mediaUrl: post.mediaUrl,
        mediaType: post.mediaType,
        stats: post.statsJson || { reactions: 0, comments: 0, shares: 0 },
        timestamp: post.createdAt,
        user: {
          id: post.user.id,
          name: post.user.name || post.user.email,
          avatar: `https://picsum.photos/seed/${post.user.id}/100/100`,
          isVerified: post.user.role === 'ADMIN',
        },
      })),
      'Studio feed fetched'
    );
  } catch (error) {
    if (error?.code === 'P2021') {
      return success(res, [], 'Studio tables are not migrated yet. Run prisma migrate.');
    }
    return failure(res, 'Error fetching studio feed');
  }
}

async function createPost(req, res) {
  try {
    const content = String(req.body?.content || '').trim();
    if (!content) return failure(res, 'Post content is required', 400);

    const user = await prisma.user.findUnique({ where: { firebaseUid: req.user.uid } });
    if (!user) return failure(res, 'User profile not found', 404);

    const post = await prisma.studioPost.create({
      data: {
        userId: user.id,
        content,
        mediaUrl: req.body?.mediaUrl || null,
        mediaType: req.body?.mediaType || 'image',
        statsJson: { reactions: 0, comments: 0, shares: 0 },
      },
      include: { user: true },
    });

    return success(res, post, 'Post created', 201);
  } catch (error) {
    if (error?.code === 'P2021') {
      return failure(res, 'Studio tables not found. Run prisma migrate first.', 400);
    }
    return failure(res, 'Error creating post');
  }
}

async function getStories(req, res) {
  try {
    const stories = await prisma.studioStory.findMany({
      orderBy: { createdAt: 'desc' },
      take: 40,
      include: { user: true },
    });
    return success(res, stories, 'Stories fetched');
  } catch (error) {
    if (error?.code === 'P2021') {
      return success(res, [], 'Studio tables are not migrated yet. Run prisma migrate.');
    }
    return failure(res, 'Error fetching stories');
  }
}

async function getReels(req, res) {
  try {
    const reels = await prisma.studioReel.findMany({
      orderBy: { createdAt: 'desc' },
      take: 40,
      include: { user: true },
    });
    return success(res, reels, 'Reels fetched');
  } catch (error) {
    if (error?.code === 'P2021') {
      return success(res, [], 'Studio tables are not migrated yet. Run prisma migrate.');
    }
    return failure(res, 'Error fetching reels');
  }
}

module.exports = {
  getFeed,
  createPost,
  getStories,
  getReels,
};
