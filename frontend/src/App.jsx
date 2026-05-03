import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SocketProvider } from './context/SocketContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BookAppointment from './pages/BookAppointment';
import DoctorPanel from './pages/DoctorPanel';

export default function App() {
  return (
    <SocketProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book" element={<BookAppointment />} />
          <Route path="/doctor-panel" element={<DoctorPanel />} />
        </Routes>
      </BrowserRouter>
    </SocketProvider>
  );
}
