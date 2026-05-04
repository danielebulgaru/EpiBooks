import { Component } from 'react'
import { Card } from 'react-bootstrap'

class SingleBook extends Component {
  render() {
    const { book, selectedAsin, changeSelectedAsin } = this.props

    return (
      <div>
        <Card
          className="h-100 shadow-sm"
          style={{
            border: selectedAsin === book.asin ? '3px solid red' : '1px solid #ddd',
          }}
        >
          <Card.Img
            variant="top"
            src={book.img}
            alt={book.title}
            onClick={() => changeSelectedAsin(book.asin)}
            style={{
              height: '300px',
              objectFit: 'cover',
              cursor: 'pointer',
            }}
          />
          <Card.Body>
            <Card.Title style={{ fontSize: '0.9rem' }}>
              {book.title}
            </Card.Title>
          </Card.Body>
        </Card>
      </div>
    )
  }
}

export default SingleBook