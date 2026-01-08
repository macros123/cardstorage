import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Cards from './pages/Cards'
import AddCard from './pages/AddCard'
import CardView from './pages/CardView'
import CardEdit from './pages/CardEdit'
import Layout from './components/Layout'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cards" element={<Cards />} />
          <Route path="/add-card" element={<AddCard />} />
          <Route path="/card/:id" element={<CardView />} />
          <Route path="/card/:id/edit" element={<CardEdit />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
