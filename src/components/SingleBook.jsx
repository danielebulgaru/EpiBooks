import { Card } from 'react-bootstrap'

const SingleBook = (props) => {
  return (
    <div>
      <Card
        className="h-100 shadow-sm"
        style={{
          border:
            props.selectedAsin === props.book.asin
              ? '3px solid red'
              : '1px solid #ddd',
        }}
      >
        <Card.Img
          variant="top"
          src={props.book.img}
          alt={props.book.title}
          onClick={() => props.changeSelectedAsin(props.book.asin)}
          style={{
            height: '300px',
            objectFit: 'cover',
            cursor: 'pointer',
          }}
        />

        <Card.Body>
          <Card.Title style={{ fontSize: '0.9rem' }}>
            {props.book.title}
          </Card.Title>
        </Card.Body>
      </Card>
    </div>
  )
}

export default SingleBook