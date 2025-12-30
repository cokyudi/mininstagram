import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import UploadPage from './pages/UploadPage';
import GalleryPage from './pages/GalleryPage';
import NavBar from './components/Navbar';

export default function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path='/' element={<UploadPage />} />
        <Route path='/gallery' element={<GalleryPage />} />
      </Routes>
    </BrowserRouter>
  )
}
