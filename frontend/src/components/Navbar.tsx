
import { useState } from 'react';
import {
  Container,
  Navbar as BootstrapNavbar,
  Nav,
  Offcanvas,
} from 'react-bootstrap';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [showMenu, setShowMenu] = useState(false);

  const closeMenu = () => setShowMenu(false);

  return (
    <BootstrapNavbar expand="lg" className="js-navbar" sticky="top">
      <Container fluid="xl">

        <BootstrapNavbar.Brand
          as={Link}
          to="/"
          className="js-brand"
          aria-label="JanSetu Home"
        >
          <img
            src="/images/jansetu-logo.png"
            alt="JanSetu Civic-Tech Platform"
            className="js-brand-logo"
          />
        </BootstrapNavbar.Brand>

        <BootstrapNavbar.Toggle
          aria-controls="jansetu-navigation"
          aria-label="Toggle navigation"
          onClick={() => setShowMenu(true)}
        />

        <BootstrapNavbar.Offcanvas
          id="jansetu-navigation"
          placement="end"
          show={showMenu}
          onHide={closeMenu}
        >
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>JanSetu</Offcanvas.Title>
          </Offcanvas.Header>

          <Offcanvas.Body>

            <Nav className="js-nav-links mx-auto">

              <Nav.Link as={NavLink} to="/" end onClick={closeMenu}>
                Home
              </Nav.Link>

              <Nav.Link
                as="a"
                href="/#nearby-services"
                onClick={closeMenu}
              >
                Services
              </Nav.Link>

              <Nav.Link as={NavLink} to="/track" onClick={closeMenu}>
                Track Complaint
              </Nav.Link>

              <Nav.Link as={NavLink} to="/community" onClick={closeMenu}>
                Community
              </Nav.Link>

              <Nav.Link as={NavLink} to="/about" onClick={closeMenu}>
                About
              </Nav.Link>

            </Nav>

            <div className="js-nav-actions">
              <Link
                to ="/login"
                className="js-report-button"
                onClick={closeMenu}
              >
                Login
                <span aria-hidden="true"> →</span>
              </Link>
            </div>

          </Offcanvas.Body>
        </BootstrapNavbar.Offcanvas>

      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;
