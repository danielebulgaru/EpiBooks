import { useCallback, useEffect, useState } from 'react'
import CommentsList from './CommentsList'
import AddComment from './AddComment'
import { Alert } from 'react-bootstrap'

const API_URL = 'https://striveschool-api.herokuapp.com/api/comments/'
const TOKEN =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWYzNDRkMmYwNDIwZDAwMTUxNTVhNmYiLCJpYXQiOjE3Nzc1NTA1NDYsImV4cCI6MTc3ODc2MDE0Nn0.Ag_r3JaxhkJlclAJlS41PLDthzBlTccvfF5FBYakIy8'

const CommentArea = (props) => {
  const [comments, setComments] = useState([])

  const fetchComments = useCallback(async () => {
    try {
      const response = await fetch(API_URL + props.asin, {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      })

      if (response.ok) {
        const data = await response.json()

        const sortedComments = data
          .sort((a, b) => b.rate - a.rate)
          .slice(0, 5)

        setComments(sortedComments)
      } else {
        console.log('Errore nel recupero dei commenti')
      }
    } catch (error) {
      console.log(error)
    }
  }, [props.asin])

  useEffect(() => {
    if (props.asin) {
      fetchComments()
    }
  }, [props.asin, fetchComments])

  if (!props.asin) {
    return (
      <Alert variant="info" data-testid="comment-area">
        Seleziona un libro per vedere i commenti
      </Alert>
    )
  }

  return (
    <div className="mt-3" data-testid="comment-area">
      <CommentsList comments={comments} />
      <AddComment asin={props.asin} refreshComments={fetchComments} />
    </div>
  )
}

export default CommentArea