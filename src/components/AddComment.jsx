import { Component } from 'react'
import { Form, Button } from 'react-bootstrap'

const API_URL = 'https://striveschool-api.herokuapp.com/api/comments/'
const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWYzNDRkMmYwNDIwZDAwMTUxNTVhNmYiLCJpYXQiOjE3Nzc1NTA1NDYsImV4cCI6MTc3ODc2MDE0Nn0.Ag_r3JaxhkJlclAJlS41PLDthzBlTccvfF5FBYakIy8'

class AddComment extends Component {
  state = {
    comment: '',
    rate: '1',
  }

  submitComment = async (e) => {
    e.preventDefault()

    const newComment = {
      comment: this.state.comment,
      rate: this.state.rate,
      elementId: this.props.asin,
    }

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        body: JSON.stringify(newComment),
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${TOKEN}`,
        },
      })

      if (response.ok) {
        this.setState({
          comment: '',
          rate: '1',
        })

        this.props.refreshComments()
      } else {
        console.log('Errore nell’invio del commento')
      }
    } catch (error) {
      console.log(error)
    }
  }

  render() {
    return (
      <Form onSubmit={this.submitComment}>
        <Form.Group className="mb-2">
          <Form.Label>Recensione</Form.Label>
          <Form.Control
            type="text"
            value={this.state.comment}
            onChange={(e) => this.setState({ comment: e.target.value })}
          />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Voto</Form.Label>
          <Form.Select
            value={this.state.rate}
            onChange={(e) => this.setState({ rate: e.target.value })}
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </Form.Select>
        </Form.Group>

        <Button type="submit" variant="primary">
          Invia recensione
        </Button>
      </Form>
    )
  }
}

export default AddComment