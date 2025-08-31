import React from 'react'
import { Link } from 'react-router-dom'

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

const TopMenu = () => {
  return (
    <>
    <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">Nikey Shope</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="home">Home</Nav.Link>
            <Nav.Link as={Link} to="Men">Men Collections</Nav.Link>
            <Nav.Link as={Link} to="Womwn">Women Collections</Nav.Link>
            <Nav.Link as={Link} to="Kids">Kids Collections</Nav.Link>
            <Nav.Link as={Link} to="Search">Search</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </>
  )
}

export default TopMenu