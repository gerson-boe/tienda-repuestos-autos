import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import RepuestosCrud from './pages/RepuestosCrud';
import Reportes from './pages/Reportes';
import Auth from './pages/Auth';
import LogsAcceso from './pages/LogsAcceso';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/crud" element={<RepuestosCrud />} />
        <Route path="/reportes" element={<Reportes />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/registro" element={<Auth />} />
        <Route path="/logs" element={<LogsAcceso />} />
      </Routes>
    </HashRouter>
  );
}