import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Header from './components/Header'
import Footer from './components/Footer'

import Home from './pages/Home'
import Contacto from './pages/Contacto'
import Productos from './pages/Productos'
import Hombre from './pages/Hombre'
import Mujer from './pages/Mujer'

function App() {
  return (
    <>
      <Header />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/productos" element={<Productos />}>
          <Route path="hombre" element={<Hombre />} />
          <Route path="mujer" element={<Mujer />} />
        </Route>

        <Route path="/contacto" element={<Contacto />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App