import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Pages/Login';
import Dashboard from './pages/Dashboard';
import OSDetail from './pages/OSDetail';

function App() {
  const token = localStorage.getItem('token');

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={token ? <Dashboard /> : <Navigate to="/" />}
        />
        <Route path="/os/:id" element={<OSDetail />} />

      </Routes>
      
    </BrowserRouter>
  );
}

export default App;
