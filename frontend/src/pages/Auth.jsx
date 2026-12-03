import React, { useState, useEffect } from 'react';
import {
  Container,
  Row,
  Col,
  Navbar,
  Nav,
  Form,
  Button,
  Alert,
  Badge,
  Card
} from 'react-bootstrap';

// Genera un reto matemático simple para el CAPTCHA [Req. 10]
const generarCaptcha = () => {
  const a = Math.floor(Math.random() * 8) + 2;
  const b = Math.floor(Math.random() * 8) + 1;
  return { pregunta: `${a} + ${b}`, respuesta: String(a + b) };
};

// Evalúa la fuerza de contraseña: Débil, Intermedia o Fuerte [Req. 9]
const evaluarPassword = (pass) => {
  if (!pass) return { nivel: '', color: 'secondary', texto: '' };
  const tieneMayus = /[A-Z]/.test(pass);
  const tieneMinus = /[a-z]/.test(pass);
  const tieneNum = /[0-9]/.test(pass);
  const tieneSimbolo = /[^A-Za-z0-9]/.test(pass);

  if (pass.length >= 8 && tieneMayus && tieneMinus && tieneNum && tieneSimbolo) {
    return { nivel: 'Fuerte', color: 'success', texto: 'Contraseña Fuerte' };
  }
  if (pass.length >= 6 && (tieneMayus || tieneMinus) && tieneNum) {
    return { nivel: 'Intermedia', color: 'warning', texto: 'Contraseña Intermedia' };
  }
  return { nivel: 'Débil', color: 'danger', texto: 'Contraseña Débil (usa 8+ caracteres, mayúscula, número y símbolo)' };
};

export default function Auth() {
  const [vista, setVista] = useState('login'); // 'login' | 'registro' | 'recuperar'

  // Usuarios simulados (luego se guardarán encriptados en NodeJS + bcrypt)
  const [usuarios, setUsuarios] = useState([
    {
      nombre: 'Administrador',
      correo: 'admin@tienda.com',
      password: 'Admin@123',
      rol: 'Administrador'
    }
  ]);

  // --- ESTADOS LOGIN + CAPTCHA + BLOQUEO 3 INTENTOS [Req. 10 y 11] ---
  const [loginCorreo, setLoginCorreo] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginRol, setLoginRol] = useState('Administrador');
  const [captcha, setCaptcha] = useState(generarCaptcha);
  const [captchaInput, setCaptchaInput] = useState('');
  const [intentosFallidos, setIntentosFallidos] = useState(0);
  const [segundosBloqueo, setSegundosBloqueo] = useState(0);
  const [mensajeAuth, setMensajeAuth] = useState(null);

  // --- ESTADOS REGISTRO [Req. 9] ---
  const [regNombre, setRegNombre] = useState('');
  const [regCorreo, setRegCorreo] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRol, setRegRol] = useState('Vendedor');

  // --- ESTADOS RECUPERAR CONTRASEÑA [Req. 12] ---
  const [recCorreo, setRecCorreo] = useState('');
  const [recNuevaPass, setRecNuevaPass] = useState('');

  // Temporizador de bloqueo cuando llegan a 3 intentos fallidos [Req. 11]
  useEffect(() => {
    if (segundosBloqueo <= 0) return;
    const timer = setInterval(() => {
      setSegundosBloqueo((prev) => {
        if (prev <= 1) {
          setIntentosFallidos(0);
          setMensajeAuth({
            tipo: 'info',
            texto: 'El tiempo de bloqueo terminó. Ya puedes intentar ingresar nuevamente.'
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [segundosBloqueo]);

  const bloqueado = segundosBloqueo > 0;
  const fuerzaPass = evaluarPassword(regPassword);

  const handleLogin = (e) => {
    e.preventDefault();
    setMensajeAuth(null);

    if (bloqueado) {
      setMensajeAuth({
        tipo: 'danger',
        texto: `Sistema bloqueado por 3 intentos fallidos. Espera ${segundosBloqueo}s.`
      });
      return;
    }

    if (captchaInput.trim() !== captcha.respuesta) {
      setMensajeAuth({
        tipo: 'warning',
        texto: 'El CAPTCHA es incorrecto. Intenta de nuevo.'
      });
      setCaptcha(generarCaptcha());
      setCaptchaInput('');
      return;
    }

    const encontrado = usuarios.find(
      (u) =>
        u.correo.toLowerCase() === loginCorreo.trim().toLowerCase() &&
        u.password === loginPassword
    );

    if (!encontrado) {
      const nuevosIntentos = intentosFallidos + 1;
      setIntentosFallidos(nuevosIntentos);
      setCaptcha(generarCaptcha());
      setCaptchaInput('');

      if (nuevosIntentos >= 3) {
        setSegundosBloqueo(30); // Bloqueo de 30 segundos (ajustable)
        setMensajeAuth({
          tipo: 'danger',
          texto: 'Has superado los 3 intentos permitidos. El ingreso está bloqueado por 30 segundos.'
        });
      } else {
        setMensajeAuth({
          tipo: 'danger',
          texto: `Credenciales incorrectas. Intento ${nuevosIntentos} de 3.`
        });
      }
      return;
    }

    // Login exitoso
    setIntentosFallidos(0);
    localStorage.setItem(
      'sesionTienda',
      JSON.stringify({
        usuario: encontrado.correo,
        nombre: encontrado.nombre,
        rol: loginRol,
        horaIngreso: new Date().toLocaleString()
      })
    );

    // TODO [Req. 13 + Backend NodeJS]: Enviar evento "ingreso" al log de acceso
    setMensajeAuth({
      tipo: 'success',
      texto: `Bienvenido/a ${encontrado.nombre} (Permiso/Rol: ${loginRol}). Sesión iniciada.`
    });
  };

  const handleRegistro = (e) => {
    e.preventDefault();
    setMensajeAuth(null);

    if (!regNombre.trim() || !regCorreo.trim() || !regPassword) {
      setMensajeAuth({ tipo: 'danger', texto: 'Completa todos los campos del registro.' });
      return;
    }

    if (fuerzaPass.nivel === 'Débil') {
      setMensajeAuth({
        tipo: 'warning',
        texto: 'Elige una contraseña Intermedia o Fuerte antes de registrarte.'
      });
      return;
    }

    // TODO [Req. 9 + Backend NodeJS]: Encriptar contraseña con bcrypt en el backend
    const simulacroHash = `bcrypt_hash_${btoa(regPassword)}`;

    setUsuarios((prev) => [
      ...prev,
      {
        nombre: regNombre.trim(),
        correo: regCorreo.trim(),
        password: regPassword,
        hashSimulado: simulacroHash,
        rol: regRol
      }
    ]);

    setMensajeAuth({
      tipo: 'success',
      texto: `Usuario ${regCorreo} registrado (fuerza: ${fuerzaPass.nivel}). En backend se guarda encriptada.`
    });
    setRegNombre('');
    setRegCorreo('');
    setRegPassword('');
    setVista('login');
  };

  const handleRecuperar = (e) => {
    e.preventDefault();
    setMensajeAuth(null);

    const existe = usuarios.some(
      (u) => u.correo.toLowerCase() === recCorreo.trim().toLowerCase()
    );

    if (!existe) {
      setMensajeAuth({
        tipo: 'danger',
        texto: 'Ese correo no está registrado en el sistema.'
      });
      return;
    }

    if (recNuevaPass.length < 6) {
      setMensajeAuth({
        tipo: 'warning',
        texto: 'Ingresa una nueva contraseña de al menos 6 caracteres.'
      });
      return;
    }

    setUsuarios((prev) =>
      prev.map((u) =>
        u.correo.toLowerCase() === recCorreo.trim().toLowerCase()
          ? { ...u, password: recNuevaPass }
          : u
      )
    );

    setMensajeAuth({
      tipo: 'success',
      texto: 'Contraseña recuperada y actualizada. Ya puedes iniciar sesión con tu nueva clave.'
    });
    setRecCorreo('');
    setRecNuevaPass('');
    setVista('login');
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar expand="lg" className="menu-pastel px-3 py-2 shadow-sm">
        <Navbar.Brand href="#/" className="fw-bold">
          <span className="badge badge-amarillo me-2">AUTO</span>
          Repuestos & Accesorios
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="menu-auth" />
        <Navbar.Collapse id="menu-auth">
          <Nav className="me-auto">
            <Nav.Link href="#/">Inicio</Nav.Link>
            <Nav.Link href="#/crud">Gestionar Repuestos (CRUD)</Nav.Link>
            <Nav.Link href="#/reportes">Reportes y Gráficos</Nav.Link>
            {/* TODO [Req. 13]: Logs de Acceso */}
            <Nav.Link href="#/logs">Logs de Acceso</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Navbar>

      <Container className="my-4 flex-grow-1">
        <Row className="justify-content-center">
          <Col xs={12} md={8} lg={6}>
            <Card className="tarjeta-producto p-4">
              <div className="d-flex flex-wrap gap-2 mb-3">
                <Button
                  size="sm"
                  variant={vista === 'login' ? 'dark' : 'outline-dark'}
                  onClick={() => {
                    setVista('login');
                    setMensajeAuth(null);
                  }}
                >
                  Login & CAPTCHA
                </Button>
                <Button
                  size="sm"
                  variant={vista === 'registro' ? 'dark' : 'outline-dark'}
                  onClick={() => {
                    setVista('registro');
                    setMensajeAuth(null);
                  }}
                >
                  Registrarse
                </Button>
                <Button
                  size="sm"
                  variant={vista === 'recuperar' ? 'dark' : 'outline-dark'}
                  onClick={() => {
                    setVista('recuperar');
                    setMensajeAuth(null);
                  }}
                >
                  ¿Olvidaste tu contraseña?
                </Button>
              </div>

              {mensajeAuth && (
                <Alert variant={mensajeAuth.tipo}>{mensajeAuth.texto}</Alert>
              )}

              {/* ==================== VISTA LOGIN [Req. 10 y 11] ==================== */}
              {vista === 'login' && (
                <Form onSubmit={handleLogin}>
                  <h4 className="fw-bold mb-2">Iniciar Sesión</h4>
                  <p className="small text-muted">
                    Demo: <strong>admin@tienda.com</strong> / <strong>Admin@123</strong> · Intentos fallidos: <strong>{intentosFallidos}/3</strong>
                  </p>

                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold">Correo electrónico</Form.Label>
                    <Form.Control
                      type="email"
                      value={loginCorreo}
                      onChange={(e) => setLoginCorreo(e.target.value)}
                      placeholder="correo@ejemplo.com"
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold">Contraseña</Form.Label>
                    <Form.Control
                      type="password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="********"
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold">Permiso / Rol</Form.Label>
                    <Form.Select
                      value={loginRol}
                      onChange={(e) => setLoginRol(e.target.value)}
                    >
                      <option value="Administrador">Administrador (Acceso total)</option>
                      <option value="Vendedor">Vendedor (Catálogo y reportes)</option>
                    </Form.Select>
                  </Form.Group>

                  {/* CAPTCHA [Req. 10] */}
                  <div className="p-3 mb-3 rounded-3 panel-filtros">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="small fw-bold">
                        CAPTCHA: ¿Cuánto es {captcha.pregunta}?
                      </span>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline-secondary"
                        onClick={() => setCaptcha(generarCaptcha())}
                      >
                        Cambiar
                      </Button>
                    </div>
                    <Form.Control
                      type="text"
                      value={captchaInput}
                      onChange={(e) => setCaptchaInput(e.target.value)}
                      placeholder="Escribe el resultado"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="btn-turquesa w-100"
                    disabled={bloqueado}
                  >
                    {bloqueado
                      ? `Bloqueado (${segundosBloqueo}s restantes)`
                      : 'Ingresar al Sistema'}
                  </Button>
                </Form>
              )}

              {/* ==================== VISTA REGISTRO [Req. 9] ==================== */}
              {vista === 'registro' && (
                <Form onSubmit={handleRegistro}>
                  <h4 className="fw-bold mb-3">Crear Cuenta</h4>

                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold">Nombre completo</Form.Label>
                    <Form.Control
                      type="text"
                      value={regNombre}
                      onChange={(e) => setRegNombre(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold">Correo electrónico</Form.Label>
                    <Form.Control
                      type="email"
                      value={regCorreo}
                      onChange={(e) => setRegCorreo(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold">Contraseña</Form.Label>
                    <Form.Control
                      type="password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Ej. Clave@123"
                      required
                    />
                    {regPassword && (
                      <div className="mt-2">
                        <Badge bg={fuerzaPass.color}>{fuerzaPass.nivel}</Badge>{' '}
                        <small className="text-muted">{fuerzaPass.texto}</small>
                      </div>
                    )}
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold">Rol</Form.Label>
                    <Form.Select
                      value={regRol}
                      onChange={(e) => setRegRol(e.target.value)}
                    >
                      <option value="Vendedor">Vendedor</option>
                      <option value="Administrador">Administrador</option>
                    </Form.Select>
                  </Form.Group>

                  <Button type="submit" className="btn-turquesa w-100">
                    Registrar Usuario
                  </Button>
                </Form>
              )}

              {/* ==================== VISTA RECUPERAR [Req. 12] ==================== */}
              {vista === 'recuperar' && (
                <Form onSubmit={handleRecuperar}>
                  <h4 className="fw-bold mb-2">Recuperar Contraseña</h4>
                  <p className="small text-muted">
                    Ingresa tu correo registrado y define tu nueva contraseña.
                  </p>

                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold">Correo registrado</Form.Label>
                    <Form.Control
                      type="email"
                      value={recCorreo}
                      onChange={(e) => setRecCorreo(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold">Nueva contraseña</Form.Label>
                    <Form.Control
                      type="password"
                      value={recNuevaPass}
                      onChange={(e) => setRecNuevaPass(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <Button type="submit" className="btn-turquesa w-100">
                    Restablecer Contraseña
                  </Button>
                </Form>
              )}
            </Card>
          </Col>
        </Row>
      </Container>

      <footer className="text-center py-3 menu-pastel mt-auto">
        <small className="fw-semibold">
          Programación WEB III · Tienda de Repuestos y Accesorios de Autos
        </small>
      </footer>
    </div>
  );
}