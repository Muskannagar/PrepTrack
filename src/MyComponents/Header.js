import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link, useNavigate } from "react-router-dom";
import "./header.css";

function Header({ username, updateUsername }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");

    updateUsername("");
    navigate("/");
  };

  return (
    <Navbar expand="lg" className="placement-navbar">
      <Container>
        <Navbar.Brand as={Link} to="/loggedin" id="placement">
          Placement Prep Board
          <h6 className="belowplace">
            Stay consistent. Get Placed.
          </h6>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/loggedin">
              Dashboard
            </Nav.Link>

            <NavDropdown title="Subjects" id="subject-dropdown">
              <NavDropdown.Item as={Link} to="/subject">
                DSA
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/subject">
                Operating System
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/subject">
                Computer Networks
              </NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="Companies" id="company-dropdown">
              <NavDropdown.Item as={Link} to="/company">
                TCS
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/company">
                Google
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/company">
                Amazon
              </NavDropdown.Item>
            </NavDropdown>

            <Nav.Link as={Link} to="/problem">
              Problem Tracker
            </Nav.Link>
          </Nav>

          <Navbar.Text className="muskan">
            Signed in as: <strong>{username || "User"}</strong>
          </Navbar.Text>

          <Nav>
            <Nav.Link
              onClick={handleLogout}
              className="logout-link"
            >
              Logout
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;