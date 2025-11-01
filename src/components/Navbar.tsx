import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar as BSNavbar, Nav, Container } from 'react-bootstrap';
import { FiShield, FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <BSNavbar
      expand="lg"
      className="glass-effect shadow-primary sticky-top py-3"
      expanded={expanded}
      onToggle={() => setExpanded(!expanded)}
    >
      <Container>
        <BSNavbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2 text-decoration-none">
          <div className="d-flex align-items-center gap-2">
            <div className="p-2 rounded-3 gradient-primary">
              <FiShield className="fs-4 text-white" />
            </div>
            <div>
              <div className="fw-bold fs-4 font-heading text-phish-blue">
                Phishery
              </div>
              <small className="text-muted brand-subtitle">
                CRYPTONIX-V1
              </small>
            </div>
          </div>
        </BSNavbar.Brand>

        <BSNavbar.Toggle aria-controls="navbar-nav" className="border-0">
          {expanded ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
        </BSNavbar.Toggle>

        <BSNavbar.Collapse id="navbar-nav">
          <Nav className="ms-auto align-items-lg-center gap-1 gap-lg-3">
            <Nav.Link
              as={Link}
              to="/"
              onClick={() => setExpanded(false)}
              className="fw-semibold px-3 py-2 rounded-2 text-dark nav-link-custom"
            >
              Home
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/learn"
              onClick={() => setExpanded(false)}
              className="fw-semibold px-3 py-2 rounded-2 text-dark nav-link-custom"
            >
              Learn
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/demo"
              onClick={() => setExpanded(false)}
              className="fw-semibold px-3 py-2 rounded-2 text-dark nav-link-custom"
            >
              Demo
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/resources"
              onClick={() => setExpanded(false)}
              className="fw-semibold px-3 py-2 rounded-2 text-dark nav-link-custom"
            >
              Resources
            </Nav.Link>
            <Nav.Link
              href="#contact"
              onClick={() => setExpanded(false)}
              className="ms-lg-2"
            >
              <button className="btn btn-primary px-4 py-2 rounded-3 w-100">
                Get Started
              </button>
            </Nav.Link>
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
};

export default Navbar;
