import { Component } from 'react'
import CommentsList from './CommentsList'
import AddComment from './AddComment'
import { Alert } from 'react-bootstrap'

const API_URL = 'https://striveschool-api.herokuapp.com/api/comments/'
const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWYzNDRkMmYwNDIwZDAwMTUxNTVhNmYiLCJpYXQiOjE3Nzc1NTA1NDYsImV4cCI6MTc3ODc2MDE0Nn0.Ag_r3JaxhkJlclAJlS41PLDthzBlTccvfF5FBYakIy8'

class CommentArea extends Component {
  state = {
    comments: [],
  }

  componentDidUpdate(prevProps) {
    if (prevProps.asin !== this.props.asin && this.props.asin) {
      this.fetchComments()
    }
  }

  fetchComments = async () => {
    try {
      const response = await fetch(API_URL + this.props.asin, {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      })

      if (response.ok) {
        const data = await response.json()

        const sortedComments = data
          .sort((a, b) => b.rate - a.rate)
          .slice(0, 5)

        this.setState({ comments: sortedComments })
      } else {
        console.log('Errore nel recupero dei commenti')
      }
    } catch (error) {
      console.log(error)
    }
  }

  render() {
    if (!this.props.asin) {
      return <Alert variant="info">Seleziona un libro per vedere i commenti</Alert>
    }

    return (
      <div className="mt-3">
        <CommentsList comments={this.state.comments} />
        <AddComment asin={this.props.asin} refreshComments={this.fetchComments} />
      </div>
    )
  }
}

export default CommentArea