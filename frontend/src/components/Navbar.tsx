
import { useState } from 'react';
import {
  Container,
  Navbar as BootstrapNavbar,
  Nav,
  Button,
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
        <BootstrapNavbar.Brand as={Link} to="/" className="js-brand">
          <span className="js-brand-mark">
            <span className="js-brand-symbol">J</span>
          </span>

          <span className="js-brand-copy">
            <strong>JanSetu</strong>
            <small>Connecting citizens to solutions</small>
          </span>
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

              <Nav.Link as={NavLink} to="/report" onClick={closeMenu}>
                Report an Issue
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
              <Button
                as={Link}
                to="/report"
                className="js-report-button"
                onClick={closeMenu}
              >
                Report an Issue
                <span aria-hidden="true"> →</span>
              </Button>
            </div>
          </Offcanvas.Body>
        </BootstrapNavbar.Offcanvas>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;
  