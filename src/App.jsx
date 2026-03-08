
import { Route,  Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import StudentForm from './pages/StudentForm'

import ViewStudents from './pages/ViewStudents'

function App() {
  

  return (
    <>
    <Routes>
    <Route path='/' element={<Home/>}/>
     <Route path='/studentform' element={<StudentForm/>}/>
      <Route path='/viewall' element={<ViewStudents/>}/>
    </Routes>
    </>
  )
}

export default App
