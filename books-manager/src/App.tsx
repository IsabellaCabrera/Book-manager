
import { BrowserRouter as Router, Routes,Route } from 'react-router'
import './App.css'
import { BookList } from './pages/BookList'
import { AddBook } from './pages/AddBook'
import { EditBook } from './pages/EditBook'
function App() {

  return (
    <>
    <Router>
      <Routes>
        <Route path='/' element={<BookList/>}></Route>
        <Route path='/addbook' element={<AddBook/>}></Route>
        <Route path='/editbook' element={<EditBook/>}></Route>
      </Routes>
    </Router>
    </>
  )
}

export default App
