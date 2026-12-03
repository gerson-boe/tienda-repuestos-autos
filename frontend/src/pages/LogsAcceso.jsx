import React, { useState, useEffect } from 'react';
import {
  Container,
  Navbar,
  Nav,
  Button,
  Table,
  Badge,
  Alert
} from 'react-bootstrap';

const CLAVE_LOGS = 'logsAccesoTienda';
const CLAVE_SESION = 'sesionTienda';

const LOGS_INICIALES = [
  {
    id: 1,
    usuario: 'admin@tienda.com',
    ip: '192.168.1.10',
    evento: 'ingreso',
    browser: 'Chrome / Windows',
    fechaHora: '2026-11-30 09:15:20'
  },
  {
    id: 2,
    usuario: 'admin@tienda.com',
    ip: '192.168.1.10',
    evento: 'salida',
    browser: 'Chrome / Windows',
    fechaHora: '2026-11-30 10:05:42'
  }
];

export default function LogsAcceso() {
  const [logs, setLogs] = useState(() => {
    const guardados = localStorage.getItem(CLAVE_LOGS);
    if (guardados) {
      try {
        return JSON.parse(guardados);
      } catch {
        return LOGS_INICIALES;
      }
    }
    return LOGS_INICIALES;
  });

  const [sesion, setSesion] = useState(() => {
    const raw = localStorage.getItem(CLAVE_SESION);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  });

  const [aviso, setAviso] = useState('');

  useEffect(() => {
    localStorage.setItem(CLAVE_LOGS, JSON.stringify(logs));
  }, [logs]);

  const agregarLog = (usuario, evento) => {
    // TODO [Req. 13 + Backend NodeJS]: En Node.js obtener IP real con req.ip y browser con req.headers['user-agent']
    const nuevoLog = {
      id: Date.now(),
      usuario,
      ip: '127.0.0.1',
      evento,
      browser: navigator.userAgent.slice(0, 45),
      fechaHora: new Date().toLocaleString()
    };
    setLogs((prev) => [nuevoLog, ...prev]);
  };

  const registrarIngresoDemo = () => {
    const usuarioActual = sesion?.usuario || 'admin@tienda.com';
    const nuevaSesion = {
      usuario: usuarioActual,
      rol: sesion?.rol || 'Administrador',
      horaIngreso: new Date().toLocaleString()
    };
    localStorage.setItem(CLAVE_SESION, JSON.stringify(nuevaSesion));
    setSesion(nuevaSesion);
    agregarLog(usuarioActual, 'ingreso');
    setAviso(`Evento "ingreso" registrado para ${usuarioActual}.`);
  };

  const registrarSalida = () => {
    const usuarioActual = sesion?.usuario || 'admin@tienda.com';
    agregarLog(usuarioActual, 'salida');
    localStorage.removeItem(CLAVE_SESION);
    setSesion(null);
    setAviso(`Evento "salida" registrado para ${usuarioActual}. Sesión cerrada.`);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar expand="lg" className="menu-pastel px-3 py-2 shadow-sm">
        <Navbar.Brand href="#/" className="fw-bold">
          <span className="badge badge-amarillo me-2">AUTO</span>
          Repuestos & Accesorios
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="menu-logs" />
        <Navbar.Collapse id="menu-logs">
          <Nav className="me-auto">
            <Nav.Link href="#/">Inicio</Nav.Link>
            <Nav.Link href="#/crud">Gestionar Repuestos (CRUD)</Nav.Link>
            <Nav.Link href="#/reportes">Reportes y Gráficos</Nav.Link>
            <Nav.Link href="#/logs" className="fw-semibold">
              Logs de Acceso
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Navbar>

      <Container className="my-4 flex-grow-1">
        <div className="p-4 mb-4 rounded-4 panel-filtros d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <h1 className="h4 fw-bold mb-1">
              Log de Acceso (Ingreso y Salida)
            </h1>
            <p className="mb-0 text-secondary">
              {sesion
                ? `Sesión activa: ${sesion.usuario} (${sesion.rol})`
                : 'No hay sesión activa actualmente.'}
            </p>
          </div>

          <div className="d-flex gap-2 flex-wrap">
            <Button className="btn-turquesa" onClick={registrarIngresoDemo}>
              Registrar Ingreso
            </Button>
            <Button variant="outline-danger" onClick={registrarSalida}>
              Registrar Salida (Logout)
            </Button>
          </div>
        </div>

        {aviso && (
          <Alert variant="info" onClose={() => setAviso('')} dismissible>
            {aviso}
          </Alert>
        )}

        <div className="bg-white p-3 rounded-4 border shadow-sm">
          <h5 className="fw-bold mb-3">Historial de Eventos</h5>
          <div className="table-responsive">
            <Table hover bordered align="middle" className="mb-0">
              <thead className="table-light">
                <tr>
                  <th>Usuario</th>
                  <th>IP</th>
                  <th>Evento</th>
                  <th>Browser</th>
                  <th>Fecha y Hora</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((item) => (
                  <tr key={item.id}>
                    <td className="fw-semibold">{item.usuario}</td>
                    <td>{item.ip}</td>
                    <td>
                      {item.evento === 'ingreso' ? (
                        <Badge bg="success">ingreso</Badge>
                      ) : (
                        <Badge bg="secondary">salida</Badge>
                      )}
                    </td>
                    <td className="small">{item.browser}</td>
                    <td>{item.fechaHora}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </div>
      </Container>

      <footer className="text-center py-3 menu-pastel mt-auto">
        <small className="fw-semibold">
          Programación WEB III · Tienda de Repuestos y Accesorios de Autos
        </small>
      </footer>
    </div>
  );
}