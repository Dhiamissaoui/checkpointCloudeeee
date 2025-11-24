import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import {Link, useNavigate} from 'react-router-dom'
import {useDispatch, useSelector} from "react-redux"
import { logout } from '../Redux/Actions/UserActions';
const NavUser=()=>{

    const token = localStorage.getItem('token')
    const connectedUser = useSelector(state=> state.UserReducer.connectedUser)
   
    const dispatch = useDispatch()
    const navigate = useNavigate()
    return(
        <Navbar bg="warning" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">Auth</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" >Home</Nav.Link>

            {
              token && connectedUser ?

              <>
                <Nav.Link as={Link} to="/Profil" >Profil</Nav.Link>
                <Nav.Link onClick={()=>{navigate('/');dispatch(logout())}}>Logout</Nav.Link>
              </>

              :

              <>
                <Nav.Link as={Link} to="/Register" >Register</Nav.Link>
                <Nav.Link as={Link} to="/Login" >Login</Nav.Link>
              </>
            }
            
          </Nav>
        </Container>
      </Navbar>
    )
}

export default NavUser