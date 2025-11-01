import express from 'express';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import path from 'path';

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024 // 5MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = process.env.ALLOWED_FILE_TYPES?.split(',') || ['.jpg', '.jpeg', '.png', '.pdf'];
    const ext = path.extname(file.originalname).toLowerCase();
    
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error(`File type ${ext} not allowed`));
    }
  }
});

// Middleware to verify admin token
const verifyAdmin = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'No token provided'
      });
    }
    
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'your_jwt_secret_key'
    );
    
    if (decoded.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Admin access required'
      });
    }
    
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      error: 'Invalid or expired token'
    });
  }
};

// Simulated content database
const contentDB = {
  articles: [],
  videos: [],
  resources: []
};

// GET /api/admin/dashboard
router.get('/dashboard', verifyAdmin, (req, res) => {
  try {
    const stats = {
      totalUsers: 10234567,
      activeUsers: 8765432,
      threatsBlocked: 1200000,
      analysesPerformed: 5678901,
      systemHealth: {
        cpu: 45.2,
        memory: 62.8,
        storage: 38.5,
        uptime: 99.9
      },
      recentActivity: [
        { type: 'threat_blocked', count: 156, timestamp: new Date().toISOString() },
        { type: 'new_user', count: 89, timestamp: new Date().toISOString() },
        { type: 'analysis_completed', count: 2341, timestamp: new Date().toISOString() }
      ]
    };
    
    res.json({
      success: true,
      data: stats,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// GET /api/admin/articles
router.get('/articles', verifyAdmin, (req, res) => {
  try {
    res.json({
      success: true,
      data: contentDB.articles,
      count: contentDB.articles.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// POST /api/admin/articles
router.post('/articles', verifyAdmin, (req, res) => {
  try {
    const { title, content, category, tags } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        error: 'Title and content are required'
      });
    }
    
    const newArticle = {
      id: contentDB.articles.length + 1,
      title,
      content,
      category: category || 'General',
      tags: tags || [],
      author: req.user.email,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    contentDB.articles.push(newArticle);
    
    res.status(201).json({
      success: true,
      data: newArticle,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// PUT /api/admin/articles/:id
router.put('/articles/:id', verifyAdmin, (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, category, tags } = req.body;
    
    const articleIndex = contentDB.articles.findIndex(a => a.id === parseInt(id));
    
    if (articleIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Article not found'
      });
    }
    
    contentDB.articles[articleIndex] = {
      ...contentDB.articles[articleIndex],
      title: title || contentDB.articles[articleIndex].title,
      content: content || contentDB.articles[articleIndex].content,
      category: category || contentDB.articles[articleIndex].category,
      tags: tags || contentDB.articles[articleIndex].tags,
      updatedAt: new Date().toISOString()
    };
    
    res.json({
      success: true,
      data: contentDB.articles[articleIndex],
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// DELETE /api/admin/articles/:id
router.delete('/articles/:id', verifyAdmin, (req, res) => {
  try {
    const { id } = req.params;
    
    const articleIndex = contentDB.articles.findIndex(a => a.id === parseInt(id));
    
    if (articleIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Article not found'
      });
    }
    
    const deleted = contentDB.articles.splice(articleIndex, 1)[0];
    
    res.json({
      success: true,
      data: deleted,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// POST /api/admin/upload
router.post('/upload', verifyAdmin, upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No file uploaded'
      });
    }
    
    const fileInfo = {
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
      mimetype: req.file.mimetype,
      path: req.file.path,
      uploadedBy: req.user.email,
      uploadedAt: new Date().toISOString()
    };
    
    res.json({
      success: true,
      data: fileInfo,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// GET /api/admin/users/progress
router.get('/users/progress', verifyAdmin, (req, res) => {
  try {
    const progressData = {
      totalUsers: 10234567,
      activeToday: 567890,
      coursesCompleted: 234567,
      averageScore: 87.5,
      topPerformers: [
        { name: 'User A', score: 98, lessonsCompleted: 45 },
        { name: 'User B', score: 96, lessonsCompleted: 42 },
        { name: 'User C', score: 94, lessonsCompleted: 40 }
      ],
      byCategory: {
        emailPhishing: { completed: 45678, averageScore: 88 },
        urlManipulation: { completed: 38901, averageScore: 85 },
        socialEngineering: { completed: 34567, averageScore: 82 }
      }
    };
    
    res.json({
      success: true,
      data: progressData,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

export default router;
