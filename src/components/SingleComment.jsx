import { ListGroup } from 'react-bootstrap'

const SingleComment = ({ comment }) => {
  return (
    <ListGroup className="mb-2">
      <ListGroup.Item style={{ fontSize: '0.85rem' }}>
        <strong>Voto:</strong> {comment.rate}/5
        <br />
        {comment.comment}
      </ListGroup.Item>
    </ListGroup>
  )
}

export default SingleComment