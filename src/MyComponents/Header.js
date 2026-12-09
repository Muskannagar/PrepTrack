import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from "react-router-dom";
import './header.css'
function Header({username}) {
  return (
    <Navbar className="bg-body-tertiary">
      <Container>
        <Navbar.Brand as={Link} to="/" id="placement">Placement Prep Board
          <h6 className='belowplace'>Stay consistent. Get Placed</h6>
        </Navbar.Brand>
        <Navbar.Toggle />
        <Nav className="me-auto">
            
            <NavDropdown title="Subjects" id="subject">
              <NavDropdown.Item as={Link} to="/subject">DSA</NavDropdown.Item>
              <NavDropdown.Item href="/subject">
                Operating System
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/subject">Computer Networks</NavDropdown.Item>
              <NavDropdown.Divider />
            </NavDropdown>
            <NavDropdown title="Companies" id="company" >
              <NavDropdown.Item as={Link} to="/company">TCS</NavDropdown.Item>
              <NavDropdown.Item href="/company">
                Google
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/company">Amazon</NavDropdown.Item>
              <NavDropdown.Divider />
            </NavDropdown>
          </Nav>
          
        <Navbar.Collapse className="justify-content-end">
          <Navbar.Text className='muskan'>
            Signed in as: <a href="#login" >{username}</a>
          </Navbar.Text>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;