import { useState } from 'react'
import { Form, Button } from 'react-bootstrap'

const API_URL = 'https://striveschool-api.herokuapp.com/api/comments/'
const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWYzNDRkMmYwNDIwZDAwMTUxNTVhNmYiLCJpYXQiOjE3Nzc1NTA1NDYsImV4cCI6MTc3ODc2MDE0Nn0.Ag_r3JaxhkJlclAJlS41PLDthzBlTccvfF5FBYakIy8'

const AddComment = (props) => {
  const [formData, setFormData] = useState({
    comment: '',
    rate: '1',
  })

  const submitComment = async (e) => {
    e.preventDefault()

    const newComment = {
      comment: formData.comment,
      rate: formData.rate,
      elementId: props.asin,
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
        setFormData({
          comment: '',
          rate: '1',
        })

        props.refreshComments()
      } else {
        console.log('Errore nell’invio del commento')
      }
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <Form onSubmit={submitComment}>
      <Form.Group className="mb-2">
        <Form.Label>Recensione</Form.Label>
        <Form.Control
          type="text"
          value={formData.comment}
          onChange={(e) =>
            setFormData({ ...formData, comment: e.target.value })
          }
        />
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Voto</Form.Label>
        <Form.Select
          value={formData.rate}
          onChange={(e) =>
            setFormData({ ...formData, rate: e.target.value })
          }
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

export default AddComment