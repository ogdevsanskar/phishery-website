import { useState } from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';
import {
  FiAlertTriangle,
  FiLock,
  FiLink,
  FiMail,
  FiEye,
  FiCheckCircle,
} from 'react-icons/fi';

const Demo = () => {
  const [selectedDemo, setSelectedDemo] = useState<'email' | 'website' | 'url'>('email');
  const [showAnnotations, setShowAnnotations] = useState(true);

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const demoScenarios = [
    {
      id: 'email' as const,
      title: 'Phishing Email',
      icon: <FiMail />,
      description: 'See how attackers craft deceptive emails',
    },
    {
      id: 'website' as const,
      title: 'Fake Website',
      icon: <FiLock />,
      description: 'Identify spoofed login pages',
    },
    {
      id: 'url' as const,
      title: 'URL Manipulation',
      icon: <FiLink />,
      description: 'Spot suspicious web addresses',
    },
  ];

  const emailAnnotations = [
    { id: 1, title: 'Suspicious Sender', text: 'support@amaz0n-verify.com', position: 'top-20 left-10' },
    { id: 2, title: 'Urgent Language', text: 'Action Required Immediately!', position: 'top-32 right-10' },
    { id: 3, title: 'Generic Greeting', text: 'Dear Customer', position: 'top-44 left-10' },
    { id: 4, title: 'Fake Link', text: 'http://amaz0n-secure.tk/verify', position: 'top-56 right-10' },
    { id: 5, title: 'Spelling Errors', text: 'verfiy your account', position: 'top-68 left-10' },
  ];

  const websiteAnnotations = [
    { id: 1, title: 'No HTTPS', text: 'http:// instead of https://', position: 'top-16 left-10' },
    { id: 2, title: 'Suspicious Domain', text: 'paypa1-login.com', position: 'top-28 right-10' },
    { id: 3, title: 'Low-Quality Graphics', text: 'Pixelated logo', position: 'top-40 left-10' },
    { id: 4, title: 'Poor Grammar', text: 'Login to your account for access', position: 'top-52 right-10' },
    { id: 5, title: 'No Contact Info', text: 'Missing support links', position: 'top-64 left-10' },
  ];

  const urlAnnotations = [
    { id: 1, title: 'Character Substitution', text: 'paypa1 (1 instead of l)', position: 'top-20 left-10' },
    { id: 2, title: 'Subdomain Trick', text: 'paypal.fake-site.com', position: 'top-32 right-10' },
    { id: 3, title: 'Strange TLD', text: '.tk or .xyz domains', position: 'top-44 left-10' },
    { id: 4, title: 'Extra Characters', text: 'paypal-secure-login.com', position: 'top-56 right-10' },
  ];

  const currentAnnotations =
    selectedDemo === 'email'
      ? emailAnnotations
      : selectedDemo === 'website'
      ? websiteAnnotations
      : urlAnnotations;

  return (
    <div className="py-20 bg-gray-50">
      <Container>
        {/* Page Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <Badge bg="" className="bg-phish-pink text-phish-blue px-4 py-2 rounded-full text-sm font-semibold mb-4">
            🛡️ EDUCATIONAL DEMO
          </Badge>
          <h1 className="font-heading text-5xl font-bold mb-4">
            Interactive Phishing Anatomy
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore common phishing tactics in a safe, controlled environment. All examples are non-functional and for educational purposes only.
          </p>
        </motion.div>

        {/* Demo Selector */}
        <Row className="mb-8 justify-content-center g-4">
          {demoScenarios.map((scenario) => (
            <Col key={scenario.id} md={4}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Card
                  onClick={() => setSelectedDemo(scenario.id)}
                  className={`cursor-pointer transition-all border-2 h-100 ${
                    selectedDemo === scenario.id
                      ? 'border-phish-blue shadow-lg'
                      : 'border-transparent hover:border-phish-lavender shadow-sm'
                  }`}
                >
                  <Card.Body className="text-center p-4">
                    <div
                      className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-3 ${
                        selectedDemo === scenario.id
                          ? 'bg-gradient-to-r from-phish-blue to-phish-lavender text-white'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {scenario.icon}
                    </div>
                    <h3 className="font-heading text-xl font-bold mb-2">{scenario.title}</h3>
                    <p className="text-gray-600 m-0 text-sm">{scenario.description}</p>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>

        {/* Toggle Annotations */}
        <div className="text-center mb-8">
          <button
            onClick={() => setShowAnnotations(!showAnnotations)}
            className="bg-phish-blue text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all inline-flex items-center gap-2"
          >
            <FiEye />
            {showAnnotations ? 'Hide' : 'Show'} Annotations
          </button>
        </div>

        {/* Demo Display */}
        <Row>
          <Col lg={8} className="mx-auto">
            <motion.div
              key={selectedDemo}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="border-0 shadow-xl overflow-hidden">
                {/* Warning Banner */}
                <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 p-3 text-center font-semibold flex items-center justify-center gap-2">
                  <FiAlertTriangle />
                  FOR EDUCATIONAL PURPOSES ONLY - NOT A REAL {selectedDemo.toUpperCase()}
                </div>

                <Card.Body className="p-0 position-relative" style={{ minHeight: '500px' }}>
                  {/* Demo Content */}
                  {selectedDemo === 'email' && (
                    <div className="p-6">
                      <div className="bg-white border rounded-lg p-4 mb-4">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <div className="text-sm text-gray-500">From:</div>
                            <div className="font-semibold text-red-600">support@amaz0n-verify.com</div>
                          </div>
                          <Badge bg="danger">SUSPICIOUS</Badge>
                        </div>
                        <div className="mb-4">
                          <div className="text-sm text-gray-500">Subject:</div>
                          <div className="font-bold text-lg text-red-600">
                            ⚠️ Action Required Immediately!
                          </div>
                        </div>
                        <hr />
                        <div className="mt-4">
                          <p className="mb-3">
                            <span className="text-red-600 font-semibold">Dear Customer,</span>
                          </p>
                          <p className="mb-3">
                            We have detected unusual activity on your account. Your account will be{' '}
                            <span className="text-red-600 font-semibold">suspended within 24 hours</span>{' '}
                            unless you verify your identity immediately.
                          </p>
                          <p className="mb-3">
                            Please click the link below to <span className="text-red-600">verfiy</span> your account:
                          </p>
                          <a
                            href="#"
                            onClick={(e) => e.preventDefault()}
                            className="text-blue-600 underline break-all text-red-600 font-semibold"
                          >
                            http://amaz0n-secure.tk/verify?user=12345
                          </a>
                          <p className="mt-4 text-gray-600 text-sm">
                            Thank you for your cooperation.
                            <br />
                            Amazon Security Team
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedDemo === 'website' && (
                    <div className="p-6">
                      <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg p-6">
                        {/* Browser Bar */}
                        <div className="bg-white rounded-t-lg p-3 mb-0 shadow-sm">
                          <div className="flex items-center gap-2">
                            <div className="flex gap-1">
                              <div className="w-3 h-3 rounded-full bg-red-400"></div>
                              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                              <div className="w-3 h-3 rounded-full bg-green-400"></div>
                            </div>
                            <div className="flex-1 bg-gray-100 rounded px-3 py-1 text-sm text-red-600 font-mono flex items-center gap-2">
                              <FiAlertTriangle className="text-red-500" />
                              http://paypa1-login.com/signin
                            </div>
                          </div>
                        </div>

                        {/* Fake Login Form */}
                        <div className="bg-white rounded-b-lg p-8 shadow-lg">
                          <div className="text-center mb-6">
                            <div className="text-4xl mb-2 opacity-60">🅿️</div>
                            <h2 className="font-bold text-2xl text-red-600">PayPa1</h2>
                            <p className="text-gray-600 text-sm">Login to your account for access</p>
                          </div>
                          <div className="space-y-4 max-w-sm mx-auto">
                            <input
                              type="email"
                              placeholder="Email"
                              className="w-full px-4 py-3 border rounded-lg"
                              disabled
                            />
                            <input
                              type="password"
                              placeholder="Password"
                              className="w-full px-4 py-3 border rounded-lg"
                              disabled
                            />
                            <button className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold opacity-60 cursor-not-allowed">
                              Log In (Disabled - Educational Demo)
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedDemo === 'url' && (
                    <div className="p-6">
                      <h3 className="font-heading text-2xl font-bold mb-6">URL Red Flags</h3>
                      <div className="space-y-4">
                        {/* Legitimate URL */}
                        <div className="border-2 border-green-500 bg-green-50 rounded-lg p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <FiCheckCircle className="text-green-600 text-xl" />
                            <span className="font-semibold text-green-700">LEGITIMATE URL</span>
                          </div>
                          <div className="font-mono text-sm bg-white p-3 rounded">
                            https://www.paypal.com/signin
                          </div>
                          <ul className="mt-3 text-sm text-gray-700 space-y-1">
                            <li>✓ Uses HTTPS encryption</li>
                            <li>✓ Correct spelling of "paypal"</li>
                            <li>✓ Official .com domain</li>
                          </ul>
                        </div>

                        {/* Phishing URLs */}
                        <div className="border-2 border-red-500 bg-red-50 rounded-lg p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <FiAlertTriangle className="text-red-600 text-xl" />
                            <span className="font-semibold text-red-700">SUSPICIOUS URLS</span>
                          </div>
                          <div className="space-y-3">
                            <div>
                              <div className="font-mono text-sm bg-white p-3 rounded text-red-600 mb-1">
                                http://paypa1-secure.tk/login
                              </div>
                              <div className="text-sm text-gray-700">
                                ⚠️ Uses "1" instead of "l", unusual .tk domain, no HTTPS
                              </div>
                            </div>
                            <div>
                              <div className="font-mono text-sm bg-white p-3 rounded text-red-600 mb-1">
                                https://paypal.fake-payment-gateway.com
                              </div>
                              <div className="text-sm text-gray-700">
                                ⚠️ Subdomain trick - "paypal" is not the main domain
                              </div>
                            </div>
                            <div>
                              <div className="font-mono text-sm bg-white p-3 rounded text-red-600 mb-1">
                                https://secure-paypal-verify.xyz/account
                              </div>
                              <div className="text-sm text-gray-700">
                                ⚠️ Extra keywords added, unusual .xyz TLD
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Annotations Overlay */}
                  {showAnnotations && (
                    <div className="position-absolute top-0 left-0 w-100 h-100 pointer-events-none">
                      {currentAnnotations.map((annotation, index) => (
                        <motion.div
                          key={annotation.id}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.15, duration: 0.3 }}
                          className={`position-absolute ${annotation.position}`}
                          style={{ pointerEvents: 'auto' }}
                        >
                          <div className="bg-red-500 text-white px-3 py-2 rounded-lg shadow-lg text-sm max-w-xs">
                            <div className="font-bold mb-1">{annotation.title}</div>
                            <div className="text-xs opacity-90">{annotation.text}</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        </Row>

        {/* Key Takeaways */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          transition={{ duration: 0.5 }}
          className="mt-12"
        >
          <Card className="border-0 shadow-lg bg-gradient-to-br from-phish-blue to-phish-lavender text-white">
            <Card.Body className="p-5">
              <h3 className="font-heading text-2xl font-bold mb-4">Key Takeaways</h3>
              <Row>
                <Col md={6}>
                  <ul className="space-y-2">
                    <li>✓ Always verify the sender's email address</li>
                    <li>✓ Look for HTTPS and correct spelling in URLs</li>
                    <li>✓ Beware of urgent or threatening language</li>
                  </ul>
                </Col>
                <Col md={6}>
                  <ul className="space-y-2">
                    <li>✓ Check for poor grammar and spelling errors</li>
                    <li>✓ Never click links in suspicious emails</li>
                    <li>✓ When in doubt, contact the company directly</li>
                  </ul>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </motion.div>
      </Container>
    </div>
  );
};

export default Demo;
