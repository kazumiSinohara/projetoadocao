import { BrowserRouter, Routes, Route, Footer } from "react-router-dom"
import Error from './routes/Error'
import Home from './routes/Home'
import Adocao from './routes/Adocao'
import ListarPet from './routes/ListarPet'
import Login from './routes/Login'

function App() {

  return (
    <BrowserRouter>
      <Nav/>
      <main>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="*" element={<Error/>}/>
          <Route path="/adocacao" element={<Adocao/>}/>
          <Route path="/listarpet" element={<ListarPet/>}/>
          <Route path="/editarpet/:id" element={<Adocao/>}/>
          
        </Routes>

      </main>
    </BrowserRouter>
  )
}

export default App
