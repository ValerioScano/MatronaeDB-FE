// import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DefaultLayout from './layouts/DefaultLayout'
import Homepage from './pages/Homepage'
import InscriptionPortalPage from './pages/InscriptionPortalPage'
import NotFoundPage from './pages/NotFoundPage'
import DetailPage from './pages/DetailPage'
import AddInscriptionPage from './pages/AddInscriptionPage'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DefaultLayout></DefaultLayout>}>
          <Route path="/" element={<Homepage></Homepage>}></Route>
          <Route path="/inscriptions" element={<InscriptionPortalPage></InscriptionPortalPage>}></Route>
          <Route path="/inscriptions/:id" element={<DetailPage></DetailPage>}></Route>
          <Route path="/inscriptions/add" element={<AddInscriptionPage></AddInscriptionPage>}></Route>
          <Route path="*" element={<NotFoundPage></NotFoundPage>}></Route>
        </Route>
      </Routes>
    </BrowserRouter>


  )
}

export default App
