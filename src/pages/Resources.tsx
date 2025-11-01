import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FiDownload, FiBook, FiExternalLink, FiCheckCircle } from 'react-icons/fi';

const Resources = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const resources = [
    {
      title: 'Phishing Detection Checklist',
      description: 'A comprehensive PDF guide with red flags to watch for in emails, websites, and messages.',
      type: 'PDF Download',
      icon: <FiDownload />,
      link: '#',
    },
    {
      title: 'Security Best Practices Guide',
      description: 'Learn industry-standard security practices to protect yourself and your organization.',
      type: 'Guide',
      icon: <FiBook />,
      link: '#',
    },
    {
      title: 'API Documentation',
      description: 'Integrate Phishery detection into your applications with our comprehensive API.',
      type: 'Documentation',
      icon: <FiExternalLink />,
      link: '#',
    },
    {
      title: 'Training Materials',
      description: 'Downloadable resources for conducting phishing awareness training sessions.',
      type: 'Training Kit',
      icon: <FiDownload />,
      link: '#',
    },
    {
      title: 'Incident Response Template',
      description: 'A ready-to-use template for responding to suspected phishing incidents.',
      type: 'Template',
      icon: <FiDownload />,
      link: '#',
    },
    {
      title: 'Threat Intelligence Feed',
      description: 'Access our curated list of known phishing domains and threat indicators.',
      type: 'API Access',
      icon: <FiExternalLink />,
      link: '#',
    },
  ];

  const faqs = [
    {
      question: 'How does Phishery detect phishing attacks?',
      answer: 'Phishery uses a multi-modal AI approach combining text analysis (NLP), visual analysis (computer vision), and domain intelligence (graph analysis) to detect phishing with 98%+ accuracy.',
    },
    {
      question: 'Is my data safe with Phishery?',
      answer: 'Yes! All analysis happens locally on your device through edge inference. Your data never leaves your control, ensuring complete privacy.',
    },
    {
      question: 'How quickly can Phishery detect threats?',
      answer: 'Our system provides real-time detection with an average response time of less than 50 milliseconds.',
    },
    {
      question: 'Can I integrate Phishery with my existing systems?',
      answer: 'Absolutely! We provide comprehensive APIs and SDKs for easy integration with email systems, browsers, and custom applications.',
    },
  ];

  const officialLinks = [
    {
      name: 'Federal Trade Commission (FTC)',
      description: 'Report phishing and learn about consumer protection',
      url: 'https://www.ftc.gov/phishing',
    },
    {
      name: 'Anti-Phishing Working Group',
      description: 'Global coalition fighting phishing and cybercrime',
      url: 'https://apwg.org/',
    },
    {
      name: 'CISA Cybersecurity',
      description: 'US Cybersecurity and Infrastructure Security Agency',
      url: 'https://www.cisa.gov/cybersecurity',
    },
    {
      name: 'National Cyber Security Centre',
      description: 'UK\'s authority on cyber security',
      url: 'https://www.ncsc.gov.uk/',
    },
  ];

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
            RESOURCES
          </span>
          <h1 className="font-heading text-5xl font-bold mb-4">
            Guides & Downloads
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to understand, detect, and prevent phishing attacks
          </p>
        </motion.div>

        {/* Downloadable Resources */}
        <section className="mb-20">
          <h2 className="font-heading text-3xl font-bold mb-8 text-center">
            Downloadable Resources
          </h2>
          <Row className="g-4">
            {resources.map((resource, index) => (
              <Col key={index} md={6} lg={4}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-100 border-0 shadow-sm hover:shadow-lg transition-all">
                    <Card.Body className="p-5">
                      <div className="bg-gradient-to-r from-phish-blue to-phish-lavender text-white w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-4">
                        {resource.icon}
                      </div>
                      <span className="text-sm text-phish-blue font-semibold">{resource.type}</span>
                      <h3 className="font-heading text-xl font-bold my-2">{resource.title}</h3>
                      <p className="text-gray-600 mb-4">{resource.description}</p>
                      <a
                        href={resource.link}
                        className="text-phish-blue font-semibold hover:underline inline-flex items-center gap-2"
                      >
                        Access Resource <FiExternalLink />
                      </a>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </section>

        {/* FAQs */}
        <section className="mb-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-heading text-3xl font-bold mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="max-w-4xl mx-auto">
              {faqs.map((faq, index) => (
                <Card key={index} className="mb-4 border-0 shadow-sm">
                  <Card.Body className="p-5">
                    <h3 className="font-heading text-xl font-bold mb-3 flex items-start gap-2">
                      <FiCheckCircle className="text-phish-blue mt-1 flex-shrink-0" />
                      {faq.question}
                    </h3>
                    <p className="text-gray-600 m-0 ml-8">{faq.answer}</p>
                  </Card.Body>
                </Card>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Official Resources */}
        <section className="mb-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-heading text-3xl font-bold mb-8 text-center">
              Official Cybersecurity Resources
            </h2>
            <Row className="g-4">
              {officialLinks.map((link, index) => (
                <Col key={index} md={6}>
                  <Card className="border-0 shadow-sm hover:shadow-lg transition-all">
                    <Card.Body className="p-4">
                      <h3 className="font-heading text-lg font-bold mb-2">{link.name}</h3>
                      <p className="text-gray-600 mb-3">{link.description}</p>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-phish-blue font-semibold hover:underline inline-flex items-center gap-2"
                      >
                        Visit Website <FiExternalLink />
                      </a>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </motion.div>
        </section>

        {/* Contact/Support CTA */}
        <section>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-0 shadow-xl bg-gradient-to-br from-phish-blue to-phish-lavender text-white">
              <Card.Body className="p-5 p-lg-8 text-center">
                <h2 className="font-heading text-4xl font-bold mb-4">
                  Need More Help?
                </h2>
                <p className="text-xl mb-6 opacity-90">
                  Our support team is available 24/7 to answer your questions
                </p>
                <div className="flex flex-wrap gap-3 justify-content-center">
                  <button className="bg-white text-phish-blue px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all">
                    Contact Support
                  </button>
                  <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-phish-blue transition-all">
                    Schedule Demo
                  </button>
                </div>
              </Card.Body>
            </Card>
          </motion.div>
        </section>
      </Container>
    </div>
  );
};

export default Resources;
