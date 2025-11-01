import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import Hero3D from '../components/Hero3D';
import {
  FiShield,
  FiAlertTriangle,
  FiEye,
  FiLock,
  FiZap,
  FiTrendingUp,
  FiUsers,
  FiGlobe,
  FiDollarSign,
} from 'react-icons/fi';

const Home = () => {
  // Animation variants for subtle entrance
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const stats = [
    { icon: <FiShield />, value: '98.2%', label: 'Detection Accuracy' },
    { icon: <FiZap />, value: '<50ms', label: 'Response Time' },
    { icon: <FiUsers />, value: '10M+', label: 'Users Protected' },
    { icon: <FiGlobe />, value: '142', label: 'Countries' },
  ];

  const features = [
    {
      icon: <FiShield className="text-4xl" />,
      title: 'AI-Powered Detection',
      description: 'Advanced machine learning models analyze emails, URLs, and content patterns to identify phishing attempts with high accuracy.',
      color: 'from-phish-blue to-phish-lavender',
    },
    {
      icon: <FiEye className="text-4xl" />,
      title: 'Visual Analysis',
      description: 'Computer vision technology detects fake login pages, cloned websites, and visual spoofing techniques used by attackers.',
      color: 'from-phish-lavender to-phish-pink',
    },
    {
      icon: <FiAlertTriangle className="text-4xl" />,
      title: 'Real-Time Alerts',
      description: 'Instant notifications when suspicious activity is detected, allowing quick action to prevent security breaches.',
      color: 'from-phish-pink to-phish-cream',
    },
    {
      icon: <FiLock className="text-4xl" />,
      title: 'Privacy First',
      description: 'All analysis happens locally on your device. Your data never leaves your control, ensuring complete privacy.',
      color: 'from-phish-cream to-phish-pink',
    },
    {
      icon: <FiTrendingUp className="text-4xl" />,
      title: 'Continuous Learning',
      description: 'Our models are updated weekly with the latest threat intelligence to stay ahead of evolving phishing tactics.',
      color: 'from-phish-pink to-phish-lavender',
    },
    {
      icon: <FiZap className="text-4xl" />,
      title: 'Lightning Fast',
      description: 'Edge inference ensures sub-50ms detection times without compromising on accuracy or device performance.',
      color: 'from-phish-lavender to-phish-blue',
    },
  ];

  const impactStats = [
    { icon: <FiAlertTriangle />, value: '1.2M+', label: 'Threats Blocked Daily', color: 'bg-red-100 text-red-600' },
    { icon: <FiDollarSign />, value: '$89M', label: 'Fraud Prevented', color: 'bg-green-100 text-green-600' },
    { icon: <FiUsers />, value: '99.9%', label: 'System Uptime', color: 'bg-blue-100 text-blue-600' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-hero py-5 py-lg-6 min-h-90vh">
        <Container>
          <Row className="align-items-center g-5 py-5">
            <Col lg={6}>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
                transition={{ duration: 0.5 }}
              >
                <div className="d-inline-block bg-white px-4 py-2 rounded-pill shadow-sm mb-4">
                  <span className="text-phish-blue fw-semibold">🛡️ AI-Powered Protection</span>
                </div>
                <h1 className="font-heading display-3 fw-bold mb-4 lh-sm">
                  Catch Phishers{' '}
                  <span className="text-phish-blue">
                    Before They Catch You
                  </span>
                </h1>
                <p className="fs-5 text-secondary mb-4 lh-base">
                  Real-time AI/ML-based phishing detection using multi-modal analysis. Protecting millions with{' '}
                  <strong className="text-phish-blue">98% accuracy</strong> and <strong className="text-phish-blue">&lt;50ms</strong> response time.
                </p>
                <div className="d-flex flex-wrap gap-3 mb-5">
                  <button className="btn btn-primary btn-lg px-5 py-3 rounded-3 fw-semibold">
                    Get Started Free
                  </button>
                  <button className="btn btn-outline-primary btn-lg px-5 py-3 rounded-3 fw-semibold">
                    Watch Demo
                  </button>
                </div>
              </motion.div>
            </Col>
            <Col lg={6}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Hero3D />
              </motion.div>
            </Col>
          </Row>

          {/* Quick Stats */}
          <Row className="mt-16 g-4">
            {stats.map((stat, index) => (
              <Col key={index} md={6} lg={3}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                >
                  <Card className="text-center border-0 shadow-primary hover-lift bg-white rounded-4">
                    <Card.Body className="p-4">
                      <div className="text-phish-blue fs-1 mb-3">{stat.icon}</div>
                      <h3 className="font-heading display-6 fw-bold text-dark mb-2">
                        {stat.value}
                      </h3>
                      <p className="text-secondary mb-0">{stat.label}</p>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-light">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="text-center mb-5"
          >
            <span className="d-inline-block bg-phish-lavender text-phish-blue px-4 py-2 rounded-pill fw-semibold mb-4">
              CAPABILITIES
            </span>
            <h2 className="font-heading display-4 fw-bold mb-4">
              Multi-Modal AI Detection
            </h2>
            <p className="fs-5 text-secondary mx-auto max-w-750">
              Multiple AI models working together to catch even the most sophisticated phishing attacks
            </p>
          </motion.div>

          <Row className="g-4">
            {features.map((feature, index) => (
              <Col key={index} md={6} lg={4}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className={`h-100 border-0 shadow-primary hover-lift rounded-4 card-gradient-${(index % 3) + 1}`}>
                    <Card.Body className="p-4">
                      <div className="d-inline-block gradient-primary text-white p-3 rounded-4 mb-4">
                        {feature.icon}
                      </div>
                      <h3 className="font-heading fs-5 fw-bold mb-3">{feature.title}</h3>
                      <p className="text-secondary mb-0 lh-base">{feature.description}</p>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Impact Stats */}
      <section className="gradient-primary text-white py-5">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="text-center mb-5"
          >
            <h2 className="font-heading display-4 fw-bold mb-4">
              Real-World Impact
            </h2>
            <p className="fs-5 opacity-75">
              Proven results from our AI-powered protection system
            </p>
          </motion.div>

          <Row className="g-4 g-lg-5">
            {impactStats.map((stat, index) => (
              <Col key={index} md={4}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className={`d-inline-flex align-items-center justify-content-center ${stat.color} rounded-circle fs-1 mb-4 stat-icon-lg`}>
                    {stat.icon}
                  </div>
                  <h3 className="font-heading display-3 fw-bold mb-3">{stat.value}</h3>
                  <p className="fs-5 opacity-75 mb-0">{stat.label}</p>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-0 shadow-primary gradient-secondary rounded-4">
              <Card.Body className="p-5 text-center">
                <h2 className="font-heading display-4 fw-bold mb-4 text-dark">
                  Ready to Protect Your Organization?
                </h2>
                <p className="fs-5 text-secondary mb-4 mx-auto max-w-650">
                  Join thousands of companies using Phishery to protect their users from phishing attacks.
                </p>
                <div className="d-flex flex-wrap gap-3 justify-content-center">
                  <button className="btn btn-primary btn-lg px-5 py-3 rounded-3 fw-semibold">
                    Start Free Trial
                  </button>
                  <button className="btn btn-outline-primary btn-lg px-5 py-3 rounded-3 fw-semibold bg-white">
                    Contact Sales
                  </button>
                </div>
                <p className="text-sm text-gray-600 mt-4 m-0">
                  ✓ 14-day free trial · ✓ No credit card required · ✓ 24/7 support
                </p>
              </Card.Body>
            </Card>
          </motion.div>
        </Container>
      </section>
    </div>
  );
};

export default Home;
