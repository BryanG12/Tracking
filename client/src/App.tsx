import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { NuevaSolicitud } from './pages/NuevaSolicitud';
import { Bandeja } from './pages/Bandeja';
import { Layout } from './components/Layout';
import { useAuthStore } from './store/authStore';

function App() {
  const token = useAuthStore(state => state.token);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={token ? <Navigate to="/dashboard" /> : <Login />} />
        
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="nueva-solicitud" element={<NuevaSolicitud />} />
          <Route path="bandeja" element={<Bandeja />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
