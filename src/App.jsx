import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home/Home';
import Login from './pages/Login/Login';
import SearchResults from './pages/SearchResults/SearchResults';
import SeatSelection from './pages/SeatSelection/SeatSelection';
import Passenger from './pages/Passenger/Passenger';
import Payment from './pages/Payment/Payment';
import Confirm from './pages/Confirm/Confirm';
import MyTickets from './pages/MyTickets/MyTickets';
import PairDevice from './pages/PairDevice/PairDevice';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/buscar" element={<SearchResults />} />
            <Route path="/asientos" element={<SeatSelection />} />
            <Route path="/pasajero" element={<Passenger />} />
            <Route path="/pago" element={<Payment />} />
            <Route path="/confirmar" element={<Confirm />} />
            <Route path="/mis-boletos" element={<MyTickets />} />
            <Route path="/emparejar/:ticketId" element={<PairDevice />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
