import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import MyNav from './components/MyNav'
import MyFooter from './components/MyFooter'
import Welcome from './components/Welcome'
import BookList from './components/BookList'
import fantasy from './data/fantasy.json'
import { Container } from 'react-bootstrap'

function App() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredBooks = fantasy.filter((book) =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <>
      <MyNav searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <Container>
        <Welcome />
        <BookList books={filteredBooks} />
      </Container>
      <MyFooter />
    </>
  )
}

export default App