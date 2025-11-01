import express from 'express';

const router = express.Router();

// Sample content data (in production, this would come from a database)
const contentData = {
  home: {
    hero: {
      badge: '🛡️ AI-Powered Protection',
      title: 'Catch Phishers Before They Catch You',
      subtitle: 'Real-time AI/ML-based phishing detection using multi-modal analysis.',
      stats: {
        accuracy: '98.2%',
        responseTime: '<50ms',
        usersProtected: '10M+',
        countries: '142'
      }
    },
    features: [
      {
        icon: 'shield',
        title: 'AI-Powered Detection',
        description: 'Advanced machine learning models analyze emails, URLs, and content patterns.'
      },
      {
        icon: 'eye',
        title: 'Visual Analysis',
        description: 'Computer vision technology detects fake login pages and cloned websites.'
      },
      {
        icon: 'alert',
        title: 'Real-Time Alerts',
        description: 'Instant notifications when suspicious activity is detected.'
      }
    ]
  },
  learn: {
    attackVectors: [
      {
        type: 'Email Phishing',
        description: 'Fraudulent emails that appear to be from legitimate sources.',
        examples: ['Fake password reset emails', 'Urgent account suspension notices']
      },
      {
        type: 'URL Manipulation',
        description: 'Using deceptive web addresses to trick users.',
        examples: ['Misspelled domains', 'Look-alike characters']
      }
    ],
    protectionTips: [
      'Verify sender email addresses carefully',
      'Hover over links before clicking',
      'Look for HTTPS and valid SSL certificates',
      'Be skeptical of urgent requests'
    ]
  }
};

// GET /api/content/home
router.get('/home', (req, res) => {
  try {
    res.json({
      success: true,
      data: contentData.home,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// GET /api/content/learn
router.get('/learn', (req, res) => {
  try {
    res.json({
      success: true,
      data: contentData.learn,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// GET /api/content/stats
router.get('/stats', (req, res) => {
  try {
    const stats = {
      threatsBlocked: {
        daily: 1200000,
        weekly: 8400000,
        monthly: 36000000,
        total: 450000000
      },
      fraudPrevented: {
        amount: 89000000,
        currency: 'USD'
      },
      systemUptime: 99.9,
      averageDetectionTime: 42,
      activeUsers: 10234567,
      countriesServed: 142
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

export default router;
