import express from 'express';
import axios from 'axios';

const router = express.Router();

// Simulated AI analysis (in production, this would call actual ML models)
const analyzeText = (text) => {
  const suspiciousKeywords = [
    'urgent', 'verify', 'suspended', 'account', 'click here',
    'confirm', 'password', 'update', 'security', 'immediate'
  ];
  
  const lowerText = text.toLowerCase();
  const foundKeywords = suspiciousKeywords.filter(keyword => 
    lowerText.includes(keyword)
  );
  
  const score = Math.min(foundKeywords.length * 15, 100);
  const isPhishing = score >= 60;
  
  return {
    isPhishing,
    confidence: score,
    redFlags: foundKeywords,
    analysis: {
      urgencyDetected: lowerText.includes('urgent') || lowerText.includes('immediate'),
      requestsCredentials: lowerText.includes('password') || lowerText.includes('login'),
      suspiciousLinks: (text.match(/http[s]?:\/\//g) || []).length > 2
    }
  };
};

const analyzeURL = (url) => {
  try {
    const urlObj = new URL(url);
    const domain = urlObj.hostname;
    
    // Check for common phishing indicators
    const suspiciousPatterns = [
      /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/, // IP address
      /-secure/i, /-verify/i, /-update/i,
      /paypa1/i, /g00gle/i, /micr0soft/i,
      /\.tk$/, /\.ml$/, /\.ga$/
    ];
    
    const foundPatterns = suspiciousPatterns.filter(pattern => 
      pattern.test(domain)
    );
    
    const score = Math.min(foundPatterns.length * 25 + (urlObj.protocol === 'http:' ? 20 : 0), 100);
    const isPhishing = score >= 50;
    
    return {
      isPhishing,
      confidence: score,
      redFlags: foundPatterns.map(p => p.toString()),
      analysis: {
        protocol: urlObj.protocol,
        domain: domain,
        hasSSL: urlObj.protocol === 'https:',
        suspiciousTLD: /\.(tk|ml|ga|cf)$/.test(domain),
        isIPAddress: /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/.test(domain)
      }
    };
  } catch (error) {
    return {
      isPhishing: false,
      confidence: 0,
      error: 'Invalid URL format'
    };
  }
};

const analyzeEmail = (emailData) => {
  const { from, subject, body } = emailData;
  
  const textAnalysis = analyzeText(`${subject} ${body}`);
  const domainMatch = from.match(/@(.+)$/);
  const domain = domainMatch ? domainMatch[1] : '';
  
  const suspiciousDomains = ['paypa1', 'g00gle', 'micr0soft', 'amaz0n'];
  const isDomainSuspicious = suspiciousDomains.some(d => domain.includes(d));
  
  const overallScore = Math.min(textAnalysis.confidence + (isDomainSuspicious ? 30 : 0), 100);
  
  return {
    isPhishing: overallScore >= 60,
    confidence: overallScore,
    redFlags: [
      ...textAnalysis.redFlags,
      ...(isDomainSuspicious ? ['suspicious domain'] : [])
    ],
    analysis: {
      ...textAnalysis.analysis,
      senderDomain: domain,
      domainSuspicious: isDomainSuspicious,
      hasAttachments: emailData.attachments?.length > 0
    }
  };
};

// POST /api/analysis/text
router.post('/text', (req, res) => {
  try {
    const { text } = req.body;
    
    if (!text || text.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Text content is required'
      });
    }
    
    const result = analyzeText(text);
    
    res.json({
      success: true,
      data: result,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// POST /api/analysis/url
router.post('/url', (req, res) => {
  try {
    const { url } = req.body;
    
    if (!url || url.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'URL is required'
      });
    }
    
    const result = analyzeURL(url);
    
    res.json({
      success: true,
      data: result,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// POST /api/analysis/email
router.post('/email', (req, res) => {
  try {
    const { from, subject, body, attachments } = req.body;
    
    if (!from || !subject || !body) {
      return res.status(400).json({
        success: false,
        error: 'Email from, subject, and body are required'
      });
    }
    
    const result = analyzeEmail({ from, subject, body, attachments });
    
    res.json({
      success: true,
      data: result,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// POST /api/analysis/batch
router.post('/batch', async (req, res) => {
  try {
    const { items } = req.body;
    
    if (!items || !Array.isArray(items)) {
      return res.status(400).json({
        success: false,
        error: 'Items array is required'
      });
    }
    
    const results = items.map(item => {
      if (item.type === 'text') {
        return { id: item.id, result: analyzeText(item.content) };
      } else if (item.type === 'url') {
        return { id: item.id, result: analyzeURL(item.content) };
      } else if (item.type === 'email') {
        return { id: item.id, result: analyzeEmail(item.content) };
      }
      return { id: item.id, error: 'Unknown type' };
    });
    
    res.json({
      success: true,
      data: results,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// GET /api/analysis/stats
router.get('/stats', (req, res) => {
  try {
    const stats = {
      totalAnalyses: 1234567,
      phishingDetected: 567890,
      accuracyRate: 98.2,
      averageResponseTime: 42,
      modelsUsed: ['BERT', 'ResNet', 'GNN'],
      lastUpdate: new Date().toISOString()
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
