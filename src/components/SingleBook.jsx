import { Component } from 'react'
import { Card } from 'react-bootstrap'
import CommentArea from './CommentArea'

class SingleBook extends Component {
  state = {
    selected: false,
  }

  toggleSelected = () => {
    this.setState((prevState) => ({
      selected: !prevState.selected,
    }))
  }

  render() {
    const { book } = this.props

    return (
      <div>
        <Card
          className="h-100 shadow-sm"
          style={{
            border: this.state.selected ? '3px solid red' : '1px solid #ddd',
          }}
        >
          <Card.Img
            variant="top"
            src={book.img}
            alt={book.title}
            onClick={this.toggleSelected}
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

        {this.state.selected && (
          <div className="mt-2 p-2 border rounded bg-light">
            <CommentArea asin={book.asin} />
          </div>
        )}
      </div>
    )
  }
}

export default SingleBook