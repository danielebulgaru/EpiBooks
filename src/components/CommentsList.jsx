import SingleComment from './SingleComment'

const CommentsList = ({ comments }) => {
  return (
    <div>
      <h5>Recensioni</h5>

      {comments.map((comment) => (
        <SingleComment key={comment._id} comment={comment} />
      ))}
    </div>
  )
}

export default CommentsList