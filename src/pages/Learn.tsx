import { useState } from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';
import {
  FiMail,
  FiLink,
  FiAlertTriangle,
  FiCheckCircle,
  FiXCircle,
  FiInfo,
} from 'react-icons/fi';

const Learn = () => {
  const [showRedFlags, setShowRedFlags] = useState(false);
  const [selectedStep, setSelectedStep] = useState(0);

  const steps = [
    {
      title: 'Email Phishing',
      icon: <FiMail />,
      description: 'Fraudulent emails that appear to come from legitimate sources, asking for sensitive information.',
      examples: ['Fake bank emails', 'Fake password reset requests', 'Impersonation of trusted brands'],
    },
    {
      title: 'URL Manipulation',
      icon: <FiLink />,
      description: 'Attackers create fake websites that look identical to real ones to steal credentials.',
      examples: ['Typosquatting (paypa1.com)', 'Subdomain tricks (login.paypal.phishing.com)', 'URL shorteners hiding real destination'],
    },
    {
      title: 'Social Engineering',
      icon: <FiInfo />,
      description: 'Psychological manipulation to trick people into revealing confidential information.',
      examples: ['Urgency tactics', 'Authority impersonation', 'Emotional manipulation'],
    },
    {
      title: 'Spear Phishing',
      icon: <FiAlertTriangle />,
      description: 'Targeted attacks using personalized information to appear more legitimate.',
      examples: ['CEO fraud', 'Vendor impersonation', 'Personalized scams'],
    },
  ];

  // Simulated phishing email data
  const emailData = {
    from: 'security@paypa1-secure.com',
    subject: 'URGENT: Your Account Will Be Suspended',
    body: `Dear Valued Customer,

We have detected unusual activity on your account. For your security, we need you to verify your information immediately.

Your account will be suspended in 24 hours if you do not take action.

Click here to verify your account now: https://secure-paypa1-login.com/verify

Thank you for your prompt attention to this matter.

PayPal Security Team`,
    redFlags: [
      { text: 'Misspelled domain: paypa1 instead of paypal', position: 'sender' },
      { text: 'Creates false urgency with suspension threat', position: 'subject' },
      { text: 'Suspicious link with misspelled domain', position: 'link' },
      { text: 'Generic greeting instead of your name', position: 'greeting' },
      { text: 'Requests immediate action', position: 'body' },
    ],
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="py-20">
      <Container>
        {/* Page Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-phish-lavender text-phish-blue px-4 py-2 rounded-full text-sm font-semibold mb-4">
            EDUCATION
          </span>
          <h1 className="font-heading text-5xl font-bold mb-4">
            How Phishing Works
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Understand the tactics attackers use and learn to identify red flags before it's too late
          </p>
        </motion.div>

        {/* Common Phishing Vectors */}
        <section className="mb-20">
          <h2 className="font-heading text-3xl font-bold mb-8 text-center">
            Common Attack Vectors
          </h2>
          <Row className="g-4">
            {steps.map((step, index) => (
              <Col key={index} md={6} lg={3}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card
                    className={`h-100 border-2 cursor-pointer transition-all ${
                      selectedStep === index
                        ? 'border-phish-blue shadow-lg'
                        : 'border-gray-200 hover:border-phish-lavender hover:shadow-md'
                    }`}
                    onClick={() => setSelectedStep(index)}
                  >
                    <Card.Body className="p-4 text-center">
                      <div className="text-phish-blue text-4xl mb-3">{step.icon}</div>
                      <h3 className="font-heading text-lg font-bold mb-2">{step.title}</h3>
                      <p className="text-sm text-gray-600 m-0">{step.description}</p>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>

          {/* Selected Step Details */}
          <motion.div
            key={selectedStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-6"
          >
            <Card className="border-0 shadow-lg bg-gradient-to-br from-phish-pink to-phish-lavender">
              <Card.Body className="p-5">
                <h4 className="font-heading text-2xl font-bold mb-4">
                  {steps[selectedStep].title} - Common Examples
                </h4>
                <ul className="space-y-2">
                  {steps[selectedStep].examples.map((example, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <FiCheckCircle className="text-phish-blue mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{example}</span>
                    </li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
          </motion.div>
        </section>

        {/* Interactive Email Simulator */}
        <section className="mb-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-heading text-3xl font-bold mb-4 text-center">
              Interactive Phishing Email Example
            </h2>
            <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
              This is a safe, educational example. Toggle "Show Red Flags" to learn what to look for.
            </p>

            <Card className="border-0 shadow-xl max-w-4xl mx-auto">
              <Card.Header className="bg-white border-bottom p-4">
                <div className="flex justify-content-between align-items-center mb-3">
                  <Badge bg="danger" className="px-3 py-2">
                    <FiAlertTriangle className="me-2" />
                    PHISHING EXAMPLE - FOR EDUCATIONAL PURPOSES ONLY
                  </Badge>
                  <button
                    onClick={() => setShowRedFlags(!showRedFlags)}
                    className={`btn btn-${showRedFlags ? 'danger' : 'primary'} btn-sm d-flex align-items-center gap-2`}
                  >
                    {showRedFlags ? <FiXCircle /> : <FiCheckCircle />}
                    {showRedFlags ? 'Hide' : 'Show'} Red Flags
                  </button>
                </div>
              </Card.Header>

              <Card.Body className="p-4">
                {/* Email Header */}
                <div className="border-bottom pb-3 mb-4">
                  <div className="mb-2">
                    <strong>From:</strong>{' '}
                    <span className={showRedFlags ? 'bg-yellow-200' : ''}>
                      {emailData.from}
                    </span>
                    {showRedFlags && (
                      <Badge bg="warning" text="dark" className="ms-2">
                        <FiAlertTriangle className="me-1" />
                        Misspelled domain!
                      </Badge>
                    )}
                  </div>
                  <div>
                    <strong>Subject:</strong>{' '}
                    <span className={showRedFlags ? 'bg-yellow-200' : ''}>
                      {emailData.subject}
                    </span>
                    {showRedFlags && (
                      <Badge bg="warning" text="dark" className="ms-2">
                        <FiAlertTriangle className="me-1" />
                        False urgency tactic!
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Email Body */}
                <div className="font-mono text-sm whitespace-pre-wrap">
                  {emailData.body.split('Click here to verify your account now:').map((part, idx) => (
                    <span key={idx}>
                      {part}
                      {idx === 0 && (
                        <>
                          {'Click here to verify your account now: '}
                          <a
                            href="#"
                            onClick={(e) => e.preventDefault()}
                            className={showRedFlags ? 'bg-yellow-200 text-danger' : 'text-primary'}
                          >
                            https://secure-paypa1-login.com/verify
                          </a>
                          {showRedFlags && (
                            <Badge bg="danger" className="ms-2 align-middle">
                              <FiXCircle className="me-1" />
                              FAKE LINK - DO NOT CLICK!
                            </Badge>
                          )}
                        </>
                      )}
                    </span>
                  ))}
                </div>
              </Card.Body>

              {/* Red Flags List */}
              {showRedFlags && (
                <Card.Footer className="bg-light p-4">
                  <h5 className="font-heading font-bold mb-3">🚩 Red Flags Detected:</h5>
                  <ul className="space-y-2">
                    {emailData.redFlags.map((flag, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <FiAlertTriangle className="text-warning mt-1 flex-shrink-0" />
                        <span>{flag.text}</span>
                      </li>
                    ))}
                  </ul>
                </Card.Footer>
              )}
            </Card>
          </motion.div>
        </section>

        {/* Protection Tips */}
        <section className="mb-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-heading text-3xl font-bold mb-8 text-center">
              How to Protect Yourself
            </h2>
            <Row className="g-4">
              {[
                {
                  title: 'Verify the Sender',
                  description: 'Check the email address carefully. Look for misspellings or unusual domains.',
                },
                {
                  title: 'Hover Before Clicking',
                  description: 'Hover over links to see the real URL before clicking. Be suspicious of shortened URLs.',
                },
                {
                  title: 'Look for HTTPS',
                  description: 'Legitimate websites use HTTPS. Check for the padlock icon in your browser.',
                },
                {
                  title: 'Be Skeptical of Urgency',
                  description: 'Phishing emails often create false urgency. Take time to verify before acting.',
                },
                {
                  title: 'Use 2FA',
                  description: 'Enable two-factor authentication on all important accounts for extra security.',
                },
                {
                  title: 'Report Suspicious Emails',
                  description: 'Report phishing attempts to your IT department or email provider.',
                },
              ].map((tip, index) => (
                <Col key={index} md={6} lg={4}>
                  <Card className="h-100 border-0 shadow-sm hover:shadow-lg transition-all">
                    <Card.Body className="p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="bg-gradient-to-r from-phish-blue to-phish-lavender text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                          {index + 1}
                        </div>
                        <h3 className="font-heading font-bold m-0">{tip.title}</h3>
                      </div>
                      <p className="text-gray-600 m-0">{tip.description}</p>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </motion.div>
        </section>

        {/* Educational Video Section */}
        <section>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="font-heading text-3xl font-bold mb-4">
              Watch: Understanding Phishing Attacks
            </h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              This educational video explains common phishing techniques and how to spot them
            </p>
            <Card className="border-0 shadow-xl max-w-4xl mx-auto overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-phish-blue to-phish-lavender flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <div className="text-6xl mb-4">📹</div>
                  <h3 className="font-heading text-2xl font-bold mb-2">Educational Video</h3>
                  <p className="mb-4">3-minute overview of phishing detection</p>
                  <button className="btn btn-light btn-lg font-semibold">
                    ▶ Watch Video
                  </button>
                  <p className="text-sm mt-3 opacity-75">
                    Includes captions and transcript for accessibility
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </section>
      </Container>
    </div>
  );
};

export default Learn;
