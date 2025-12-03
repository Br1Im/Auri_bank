import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Exchange from './pages/Exchange';
import Loans from './pages/Loans';
import Deposits from './pages/Deposits';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/exchange" element={<Exchange />} />
      <Route path="/loans" element={<Loans />} />
      <Route path="/deposits" element={<Deposits />} />
      <Route path="/login" element={<div className="p-8 text-center">Login Page (Coming Soon)</div>} />
      <Route path="/register" element={<div className="p-8 text-center">Register Page (Coming Soon)</div>} />
    </Routes>
  );
}

export default App;
