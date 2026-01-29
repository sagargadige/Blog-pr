import { Container, Navbar, Nav, Button } from 'react-bootstrap';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';

const CustomNavbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand as={NavLink} to="/" className="fw-bold">
          <i className="bi bi-journal-text me-2"></i>
          BlogApp
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          {user ? (
            <>
              <Nav className="me-auto">
                <Nav.Link as={NavLink} to="/" className="mx-2">
                  <i className="bi bi-house-door me-1"></i>
                  Home
                </Nav.Link>
                <Nav.Link as={NavLink} to="/my-blogs" className="mx-2">
                  <i className="bi bi-journals me-1"></i>
                  My Blogs
                </Nav.Link>
                <Nav.Link as={NavLink} to="/add-blog" className="mx-2">
                  <i className="bi bi-plus-circle me-1"></i>
                  Add Blog
                </Nav.Link>
              </Nav>
              
              <Nav className="align-items-center">
                <Navbar.Text className="me-3 text-light">
                  <i className="bi bi-person-circle me-1"></i>
                  Welcome, <span className="fw-bold">{user.username}</span>
                </Navbar.Text>
                <Button 
                  variant="outline-light" 
                  size="sm"
                  onClick={handleLogout}
                >
                  <i className="bi bi-box-arrow-right me-1"></i>
                  Logout
                </Button>
              </Nav>
            </>
          ) : (
            <Nav className="ms-auto">
              <Nav.Link as={NavLink} to="/login" className="mx-2">
                <i className="bi bi-box-arrow-in-right me-1"></i>
                Login
              </Nav.Link>
              <Nav.Link as={NavLink} to="/signup">
                <Button variant="primary" size="sm">
                  <i className="bi bi-person-plus me-1"></i>
                  Sign Up
                </Button>
              </Nav.Link>
            </Nav>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default CustomNavbar;