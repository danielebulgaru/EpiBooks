import { Component } from "react"
import { Container, Row, Col } from "react-bootstrap"
import SingleBook from "./SingleBook"
import CommentArea from "./CommentArea"

class BookList extends Component {
  state = {
    selectedAsin: null,
  }

  changeSelectedAsin = (asin) => {
    this.setState({
      selectedAsin: asin,
    })
  }

  render() {
    return (
      <Container>
        <Row className="g-4">
          <Col xs={12} md={8}>
            <Row className="g-4">
              {this.props.books.map((book) => (
                <Col key={book.asin} xs={12} sm={6} lg={4}>
                  <SingleBook
                    book={book}
                    selectedAsin={this.state.selectedAsin}
                    changeSelectedAsin={this.changeSelectedAsin}
                  />
                </Col>
              ))}
            </Row>
          </Col>

          <Col xs={12} md={4}>
            <CommentArea asin={this.state.selectedAsin} />
          </Col>
        </Row>
      </Container>
    )
  }
}

export default BookList