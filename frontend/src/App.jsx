import { Navigate, Route, Routes } from 'react-router';
import Inicio from './pages/Inicio.jsx';
import PanelMedico from './pages/PanelMedico.jsx';
import PortalPaciente from './pages/PortalPaciente.jsx';
import './App.css';

export default function App() {
  return <Routes>
    <Route path="/" element={<Inicio />} />
    <Route path="/medico/*" element={<PanelMedico />} />
    <Route path="/paciente" element={<PortalPaciente />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}
