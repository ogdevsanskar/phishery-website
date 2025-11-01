import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { FiShield, FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-20">
      <Container>
        <Row className="g-4">
          {/* Brand Section */}
          <Col lg={4} md={6}>
            <div className="flex items-center gap-2 mb-4">
              <FiShield className="text-3xl text-phish-blue" />
              <h3 className="text-white text-2xl font-heading font-bold m-0">Phishery</h3>
            </div>
            <p className="text-gray-400 mb-4">
              Educational platform for phishing awareness and prevention. Learn to identify and protect yourself from phishing attacks.
            </p>
            <div className="flex gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-phish-blue transition-colors"
                aria-label="GitHub"
              >
                <FiGithub className="text-2xl" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-phish-blue transition-colors"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="text-2xl" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-phish-blue transition-colors"
                aria-label="Twitter"
              >
                <FiTwitter className="text-2xl" />
              </a>
              <a
                href="mailto:contact@phishery.ai"
                className="text-gray-400 hover:text-phish-blue transition-colors"
                aria-label="Email"
              >
                <FiMail className="text-2xl" />
              </a>
            </div>
          </Col>

          {/* Quick Links */}
          <Col lg={2} md={6}>
            <h4 className="text-white font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="list-unstyled space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-phish-blue transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/learn" className="text-gray-400 hover:text-phish-blue transition-colors">
                  Learn
                </Link>
              </li>
              <li>
                <Link to="/demo" className="text-gray-400 hover:text-phish-blue transition-colors">
                  Demo
                </Link>
              </li>
              <li>
                <Link to="/resources" className="text-gray-400 hover:text-phish-blue transition-colors">
                  Resources
                </Link>
              </li>
            </ul>
          </Col>

          {/* Resources */}
          <Col lg={3} md={6}>
            <h4 className="text-white font-heading font-semibold mb-4">Resources</h4>
            <ul className="list-unstyled space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-phish-blue transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-phish-blue transition-colors">
                  API Reference
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-phish-blue transition-colors">
                  Community
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-phish-blue transition-colors">
                  Support
                </a>
              </li>
            </ul>
          </Col>

          {/* Legal */}
          <Col lg={3} md={6}>
            <h4 className="text-white font-heading font-semibold mb-4">Legal</h4>
            <ul className="list-unstyled space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-phish-blue transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-phish-blue transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-phish-blue transition-colors">
                  Cookie Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-phish-blue transition-colors">
                  Accessibility
                </a>
              </li>
            </ul>
          </Col>
        </Row>

        {/* Bottom Bar */}
        <hr className="border-gray-700 my-8" />
        <Row>
          <Col md={6} className="text-center text-md-start mb-3 mb-md-0">
            <p className="text-gray-400 m-0">
              © {currentYear} Phishery (CRYPTONIX-V1). All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <p className="text-gray-400 m-0">
              Made with ❤️ for a safer internet
            </p>
          </Col>
        </Row>

        {/* Disclaimer */}
        <div className="mt-4 p-4 bg-gray-800 rounded-lg">
          <p className="text-sm text-gray-400 m-0 text-center">
            <strong className="text-white">Educational Purpose Only:</strong> This platform is designed for awareness and education about phishing threats. 
            All examples are for educational purposes and should not be used for malicious activities.
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
