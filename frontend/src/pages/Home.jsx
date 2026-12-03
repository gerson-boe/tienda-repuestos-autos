import React, { useState } from 'react';
import {
  Container,
  Row,
  Col,
  Navbar,
  Nav,
  Form,
  Button,
  Card,
  Badge
} from 'react-bootstrap';

// =========================================================================
// AQUÍ AGREGAS MÁS PRODUCTOS Y PEGAS EL LINK DE TU IMAGEN EN `imagenUrl`
// Ejemplo: imagenUrl: 'https://tu-enlace-de-imagen.jpg'
// =========================================================================
const PRODUCTOS_INICIALES = [
  {
    id: 1,
    codigo: 'REP-001',
    nombre: 'Filtro de Aire Deportivo',
    categoria: 'Repuestos',
    precio: 120.0,
    stock: 15,
    destacado: true,
    imagenUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpGDfNinwbRnIFDVmqNI0N2BbHTcJUCbzRBjocL3WwSA&s' // <-- PON ACA TU LINK DE IMAGEN
  },
  {
    id: 2,
    codigo: 'ACC-002',
    nombre: 'Luces LED H4 Súper Brillo',
    categoria: 'Accesorios',
    precio: 85.0,
    stock: 25,
    destacado: true,
    imagenUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStG2hI14wBXOqgEgxwlJFefiNQb5n1ZJtHN9FcdackDA&s=10' // <-- PON ACA TU LINK DE IMAGEN
  },
  {
    id: 3,
    codigo: 'REP-003',
    nombre: 'Pastillas de Freno Delanteras',
    categoria: 'Repuestos',
    precio: 190.0,
    stock: 8,
    destacado: false,
    imagenUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVhYsPt0oIqjqfrE87E_CkUSczuTYD056JEaGQqhPJHg&s=10' // <-- PON ACA TU LINK DE IMAGEN
  },
  {
    id: 4,
    codigo: 'ACC-004',
    nombre: 'Cubre Asientos Pastel & Negro',
    categoria: 'Accesorios',
    precio: 240.0,
    stock: 10,
    destacado: false,
    imagenUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnDGk4s2jB22LEhxu7r1KFYOe1OcN3rBFfB6zb8unoKg&s=10' // <-- PON ACA TU LINK DE IMAGEN
  },
  {
    id: 5,
    codigo: 'REP-005',
    nombre: 'Bujías de Iridio (Juego x4)',
    categoria: 'Repuestos',
    precio: 160.0,
    stock: 20,
    destacado: true,
    imagenUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkFN-L-Z-DwSCtVRl297lB_PuWto5kQ1SbWZkkXv9QhA&s=10' // <-- PON ACA TU LINK DE IMAGEN
  },
  {
    id: 6,
    codigo: 'REP-006',
    nombre: 'Bomba de Agua Automotriz',
    categoria: 'Repuestos',
    precio: 280.0,
    stock: 6,
    destacado: false,
    imagenUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTztHUoi0O4hMwtmtpz7xvaO99J-a0ZtGMf_bUWwL77_w&s=10' // <-- PON ACA TU LINK DE IMAGEN
  },
  {
    id: 7,
    codigo: 'ACC-007',
    nombre: 'Cámara de Retroceso HD',
    categoria: 'Accesorios',
    precio: 150.0,
    stock: 12,
    destacado: true,
    imagenUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHgTa2DmIM9eFJb_8NM2m0aUJahbZv_Wg87-WEX3nK-A&s=10' // <-- PON ACA TU LINK DE IMAGEN
  },
  {
    id: 8,
    codigo: 'ACC-008',
    nombre: 'Alfombras Antideslizantes 4 Piezas',
    categoria: 'Accesorios',
    precio: 110.0,
    stock: 18,
    destacado: false,
    imagenUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHDmhuarBACmnX5360M0NFTcIWJi2BrH4hei3-ktmnBQ&s=10' // <-- PON ACA TU LINK DE IMAGEN
  }
];

const CATEGORIAS = ['Todas', 'Repuestos', 'Accesorios'];

export default function Home() {
  const [busqueda, setBusqueda] = useState('');
  const [categoriaActiva, setCategoriaActiva] = useState('Todas');

  const productosFiltrados = PRODUCTOS_INICIALES.filter((item) => {
    const coincideTexto =
      item.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      item.codigo.toLowerCase().includes(busqueda.toLowerCase());
    const coincideCategoria =
      categoriaActiva === 'Todas' || item.categoria === categoriaActiva;
    return coincideTexto && coincideCategoria;
  });

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* [Req. 2 y Req. 14] MENÚ PRINCIPAL */}
      <Navbar expand="lg" className="menu-pastel px-3 py-2 shadow-sm">
        <Navbar.Brand href="#/" className="fw-bold">
          <span className="badge badge-amarillo me-2">AUTO</span>
          Repuestos & Accesorios
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="menu-tienda" />

        <Navbar.Collapse id="menu-tienda">
          <Nav className="me-auto">
            <Nav.Link href="#/" className="fw-semibold">
              Inicio
            </Nav.Link>
            {/* TODO [Req. 3 y Req. 6]: CRUD con eliminación lógica y validaciones */}
            <Nav.Link href="#/crud">Gestionar Repuestos (CRUD)</Nav.Link>
            {/* TODO [Req. 7 y Req. 8]: Reporte PDF y Gráfico Estadístico */}
            <Nav.Link href="#/reportes">Reportes y Gráficos</Nav.Link>
            {/* TODO [Req. 13]: Log de Acceso (ingreso/salida) */}
            <Nav.Link href="#/logs">Logs de Acceso</Nav.Link>
          </Nav>

          <Nav className="gap-2 mt-2 mt-lg-0">
            {/* TODO [Req. 10 y Req. 11]: Login con CAPTCHA y bloqueo de 3 intentos */}
            <Button href="#/login" variant="outline-dark" size="sm">
              Iniciar Sesión
            </Button>
            {/* TODO [Req. 9]: Registro con fuerza de contraseña y encriptación */}
            <Button href="#/registro" className="btn-turquesa" size="sm">
              Registrarse
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Navbar>

      {/* [Req. 1] OBJETIVO + BUSCADOR Y FILTROS */}
      <Container className="my-4 flex-grow-1">
        <div className="p-4 mb-4 rounded-4 panel-filtros">
          <h1 className="h3 fw-bold mb-1">
            Tienda de Repuestos y Accesorios para Autos
          </h1>
          <p className="mb-0 text-secondary">
            Objetivo: Facilitar la búsqueda, control de inventario, seguridad y reportes de repuestos y accesorios automotrices.
          </p>
        </div>

        <Row className="g-4">
          <Col xs={12} md={4} lg={3}>
            <div className="p-3 panel-filtros">
              <h5 className="fw-bold mb-3">Buscar y Filtrar</h5>

              <Form.Group className="mb-3">
                <Form.Label className="small fw-semibold">
                  Nombre o código
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Ej. Filtro, LED, REP-001"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                />
              </Form.Group>

              <div className="d-grid gap-2">
                {CATEGORIAS.map((cat) => (
                  <Button
                    key={cat}
                    size="sm"
                    variant={categoriaActiva === cat ? 'dark' : 'light'}
                    onClick={() => setCategoriaActiva(cat)}
                  >
                    {cat}
                  </Button>
                ))}
              </div>
            </div>
          </Col>

          <Col xs={12} md={8} lg={9}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="fw-bold mb-0">Catálogo Disponible</h4>
              <span className="badge badge-coral rounded-pill px-3 py-2">
                {productosFiltrados.length} productos
              </span>
            </div>

            {productosFiltrados.length === 0 ? (
              <div className="alert alert-warning">
                No se encontraron productos con ese filtro.
              </div>
            ) : (
              <Row xs={1} sm={2} lg={3} className="g-3">
                {productosFiltrados.map((prod) => (
                  <Col key={prod.id}>
                    <Card className="h-100 tarjeta-producto p-2">
                      {/* ===================================================== */}
                      {/* ESPACIO PARA TU IMAGEN (PON EL LINK EN `imagenUrl`)   */}
                      {/* ===================================================== */}
                      {prod.imagenUrl ? (
                        <Card.Img
                          variant="top"
                          src={prod.imagenUrl}
                          alt={prod.nombre}
                          style={{
                            height: '150px',
                            objectFit: 'cover',
                            borderRadius: '12px'
                          }}
                        />
                      ) : (
                        <div
                          className="d-flex flex-column justify-content-center align-items-center text-center p-2"
                          style={{
                            height: '150px',
                            backgroundColor: '#f3ecff',
                            border: '2px dashed #c4b5fd',
                            borderRadius: '12px'
                          }}
                        >
                          <span className="small fw-bold text-dark">
                            PON ACA TU LINK DE IMAGEN
                          </span>
                          <small className="text-muted">
                            (campo imagenUrl en {prod.codigo})
                          </small>
                        </div>
                      )}

                      <Card.Body className="d-flex flex-column">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <Badge bg="secondary">{prod.codigo}</Badge>
                          {prod.destacado && (
                            <Badge className="badge-amarillo">Top</Badge>
                          )}
                        </div>

                        <Card.Title className="fs-6 fw-bold">
                          {prod.nombre}
                        </Card.Title>
                        <p className="small text-muted mb-2">
                          Categoría: {prod.categoria} | Stock: {prod.stock}
                        </p>

                        <div className="mt-auto pt-2 d-flex justify-content-between align-items-center">
                          <span className="fw-bold fs-5 text-dark">
                            Bs {prod.precio.toFixed(2)}
                          </span>
                          <Button className="btn-turquesa" size="sm">
                            Ver más
                          </Button>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            )}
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