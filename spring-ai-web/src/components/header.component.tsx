import { useState } from "react";
import { Button, Container, Nav, Navbar, NavLink, Offcanvas, type NavLinkProps } from "react-bootstrap";
import { List } from "react-bootstrap-icons";
import { Link } from "react-router-dom";

/**
 * 
 * @returns <div className="container">
                <h1 className="mb-0">My Portfolio</h1>
               
                
                <Offcanvas show={show} onHide={() => setShow(false)}>
                    <Offcanvas.Header closeButton>
                    <Offcanvas.Title>Navigation</Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body>
                    
                    </Offcanvas.Body>
                </Offcanvas>
            </div>
        </header> 
 */
const getNavLinkClass = (
  navData: { isActive: boolean }
): string =>
  "px-3 py-2 rounded mb-1 " +
  (navData.isActive
    ? "bg-primary text-white fw-semibold"
    : "text-dark");
    
export const Header: React.FC = () => {
    const [show, setShow] = useState(false);
    return (
        <Navbar bg="light" variant="light" expand={false} className="mb-3">
            <Container fluid>
                <Navbar.Brand className="d-flex align-items-center">
                    <Button  variant="outline-dark" className="d-flex align-items-center me-2" onClick={() => setShow(true)}>
                        <List size={20}/>
                    </Button>
                    <span className="mb-0">Spring AI Portfolio</span>
                </Navbar.Brand>
                <Offcanvas show={show} onHide={() => setShow(false)}>
                    <Offcanvas.Header closeButton>
                        <Offcanvas.Title>Navigation</Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body>
                        <Nav className="flex-column">
                            <Nav.Link
                            as={NavLink}
                            href="/resume-reviewer">
                            Resume Reviewer
                            </Nav.Link>
                            <Nav.Link
                            as={NavLink}
                            href="/interview-simulator">
                            Interview Simulator
                            </Nav.Link>
                        </Nav>
                    </Offcanvas.Body>
                </Offcanvas>
            </Container>
        </Navbar>  
    );
}