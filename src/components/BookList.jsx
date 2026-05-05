import { useState } from "react"
import { Container, Row, Col } from "react-bootstrap"
import SingleBook from "./SingleBook"
import CommentArea from "./CommentArea"

const BookList = (props) => {
  const [selectedAsin, setSelectedAsin] = useState(null);

  return (
    <Container>
      <Row className="g-4">
      
        <Col xs={12} md={8}>
          <Row className="g-4">
            {props.books.map((book) => (
              <Col key={book.asin} xs={12} sm={6} lg={4}>
                <SingleBook
                  book={book}
                  selectedAsin={selectedAsin}
                  changeSelectedAsin={setSelectedAsin}
                />
              </Col>
            ))}
          </Row>
        </Col>

        <Col xs={12} md={4}>
          <CommentArea asin={selectedAsin} />
        </Col>
      </Row>
    </Container>
  )
}

export default BookList