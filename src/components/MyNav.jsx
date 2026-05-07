import { Navbar, Nav, Container, Form } from 'react-bootstrap'

const MyNav = (props) => {
  return (
    <Navbar expand="lg" bg="dark" data-bs-theme="dark" className="mb-3">
      <Container fluid>
        <Navbar.Brand href="#">EpiBooks</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#">Home</Nav.Link>
            <Nav.Link href="#">About</Nav.Link>
            <Nav.Link href="#">Browse</Nav.Link>
          </Nav>

          <Form>
            <Form.Control
              type="search"
              placeholder="Cerca un libro"
              value={props.searchQuery}
              onChange={(e) => props.setSearchQuery(e.target.value)}
            />
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default MyNav