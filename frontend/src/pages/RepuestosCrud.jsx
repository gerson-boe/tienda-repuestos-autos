import React, { useState } from 'react';
import {
  Container,
  Row,
  Col,
  Navbar,
  Nav,
  Form,
  Button,
  Table,
  Badge,
  Alert
} from 'react-bootstrap';

const INICIAL_INVENTARIO = [
  {
    id: 1,
    codigo: 'REP-001',
    nombre: 'Filtro de Aire Deportivo',
    categoria: 'Repuestos',
    precio: 120.0,
    stock: 15,
    imagenUrl: '',
    activo: true
  },
  {
    id: 2,
    codigo: 'ACC-002',
    nombre: 'Luces LED H4 Súper Brillo',
    categoria: 'Accesorios',
    precio: 85.0,
    stock: 25,
    imagenUrl: '',
    activo: true
  },
  {
    id: 3,
    codigo: 'REP-003',
    nombre: 'Pastillas de Freno Delanteras',
    categoria: 'Repuestos',
    precio: 190.0,
    stock: 8,
    imagenUrl: '',
    activo: true
  }
];

const FORM_VACIO = {
  codigo: '',
  nombre: '',
  categoria: 'Repuestos',
  precio: '',
  stock: '',
  imagenUrl: ''
};

export default function RepuestosCrud() {
  const [productos, setProductos] = useState(INICIAL_INVENTARIO);
  const [form, setForm] = useState(FORM_VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [errores, setErrores] = useState({});
  const [mensaje, setMensaje] = useState('');
  const [verEliminados, setVerEliminados] = useState(false);

  // =========================================================================
  // [Req. 6] VALIDACIONES DE CAMPOS DE ENTRADA
  // =========================================================================
  const validarFormulario = () => {
    const nuevosErrores = {};

    if (!form.codigo.trim() || form.codigo.trim().length < 3) {
      nuevosErrores.codigo = 'Ingresa un código válido (mínimo 3 caracteres).';
    }
    if (!form.nombre.trim() || form.nombre.trim().length < 3) {
      nuevosErrores.nombre = 'Ingresa el nombre del repuesto o accesorio.';
    }
    if (!['Repuestos', 'Accesorios'].includes(form.categoria)) {
      nuevosErrores.categoria = 'Selecciona una categoría válida.';
    }
    const precioNum = Number(form.precio);
    if (form.precio === '' || Number.isNaN(precioNum) || precioNum <= 0) {
      nuevosErrores.precio = 'El precio debe ser mayor a 0.';
    }
    const stockNum = Number(form.stock);
    if (
      form.stock === '' ||
      !Number.isInteger(stockNum) ||
      stockNum < 0
    ) {
      nuevosErrores.stock = 'El stock debe ser un número entero de 0 o más.';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMensaje('');

    if (!validarFormulario()) {
      return;
    }

    const datosLimpios = {
      codigo: form.codigo.trim().toUpperCase(),
      nombre: form.nombre.trim(),
      categoria: form.categoria,
      precio: Number(form.precio),
      stock: Number(form.stock),
      imagenUrl: form.imagenUrl.trim()
    };

    if (editandoId !== null) {
      // TODO [Req. 3 + Backend NodeJS]: Aquí también puedes hacer PUT /api/productos/:id
      setProductos((prev) =>
        prev.map((item) =>
          item.id === editandoId ? { ...item, ...datosLimpios } : item
        )
      );
      setMensaje('Producto actualizado correctamente.');
      setEditandoId(null);
    } else {
      // TODO [Req. 3 + Backend NodeJS]: Aquí también puedes hacer POST /api/productos
      const nuevoProducto = {
        id: Date.now(),
        ...datosLimpios,
        activo: true
      };
      setProductos((prev) => [...prev, nuevoProducto]);
      setMensaje('Producto agregado al inventario.');
    }

    setForm(FORM_VACIO);
    setErrores({});
  };

  const handleEditar = (prod) => {
    setEditandoId(prod.id);
    setForm({
      codigo: prod.codigo,
      nombre: prod.nombre,
      categoria: prod.categoria,
      precio: prod.precio,
      stock: prod.stock,
      imagenUrl: prod.imagenUrl || ''
    });
    setErrores({});
    setMensaje('');
  };

  const handleCancelarEdicion = () => {
    setEditandoId(null);
    setForm(FORM_VACIO);
    setErrores({});
  };

  // =========================================================================
  // [Req. 3] ELIMINACIÓN LÓGICA (NO BORRA EL REGISTRO, CAMBIA `activo: false`)
  // =========================================================================
  const handleEliminacionLogica = (id) => {
    // TODO [Backend NodeJS]: PATCH /api/productos/:id/eliminar-logico ({ activo: false })
    setProductos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, activo: false } : item))
    );
    setMensaje('Eliminación lógica realizada: el registro quedó inactivo.');
  };

  const handleRestaurar = (id) => {
    setProductos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, activo: true } : item))
    );
    setMensaje('Registro reactivado correctamente.');
  };

  const listaVisible = productos.filter((item) =>
    verEliminados ? true : item.activo
  );

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Menú superior */}
      <Navbar expand="lg" className="menu-pastel px-3 py-2 shadow-sm">
        <Navbar.Brand href="#/" className="fw-bold">
          <span className="badge badge-amarillo me-2">AUTO</span>
          Repuestos & Accesorios
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="menu-crud" />
        <Navbar.Collapse id="menu-crud">
          <Nav className="me-auto">
            <Nav.Link href="#/">Inicio</Nav.Link>
            <Nav.Link href="#/crud" className="fw-semibold">
              Gestionar Repuestos (CRUD)
            </Nav.Link>
            {/* TODO [Req. 7 y 8]: Reportes y Gráficos */}
            <Nav.Link href="#/reportes">Reportes y Gráficos</Nav.Link>
            {/* TODO [Req. 13]: Logs de Acceso */}
            <Nav.Link href="#/logs">Logs de Acceso</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Navbar>

      <Container className="my-4 flex-grow-1">
        <div className="p-4 mb-4 rounded-4 panel-filtros">
          <h1 className="h4 fw-bold mb-1">
            Gestión de Repuestos y Accesorios (CRUD con Eliminación Lógica)
          </h1>
          <p className="mb-0 text-secondary">
            Los registros eliminados no se borran por completo; pasan a estado inactivo para conservar el historial.
          </p>
        </div>

        {mensaje && (
          <Alert variant="success" onClose={() => setMensaje('')} dismissible>
            {mensaje}
          </Alert>
        )}

        <Row className="g-4">
          {/* Formulario con validaciones */}
          <Col xs={12} lg={4}>
            <div className="p-4 panel-filtros">
              <h5 className="fw-bold mb-3">
                {editandoId !== null ? 'Editar Producto' : 'Nuevo Producto'}
              </h5>

              <Form onSubmit={handleSubmit} noValidate>
                <Form.Group className="mb-3">
                  <Form.Label className="small fw-semibold">Código</Form.Label>
                  <Form.Control
                    type="text"
                    name="codigo"
                    placeholder="Ej. REP-010"
                    value={form.codigo}
                    onChange={handleChange}
                    isInvalid={!!errores.codigo}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errores.codigo}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="small fw-semibold">Nombre</Form.Label>
                  <Form.Control
                    type="text"
                    name="nombre"
                    placeholder="Ej. Amortiguador Delantero"
                    value={form.nombre}
                    onChange={handleChange}
                    isInvalid={!!errores.nombre}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errores.nombre}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="small fw-semibold">
                    Categoría
                  </Form.Label>
                  <Form.Select
                    name="categoria"
                    value={form.categoria}
                    onChange={handleChange}
                    isInvalid={!!errores.categoria}
                  >
                    <option value="Repuestos">Repuestos</option>
                    <option value="Accesorios">Accesorios</option>
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">
                    {errores.categoria}
                  </Form.Control.Feedback>
                </Form.Group>

                <Row>
                  <Col xs={6}>
                    <Form.Group className="mb-3">
                      <Form.Label className="small fw-semibold">
                        Precio (Bs)
                      </Form.Label>
                      <Form.Control
                        type="number"
                        step="0.01"
                        name="precio"
                        placeholder="0.00"
                        value={form.precio}
                        onChange={handleChange}
                        isInvalid={!!errores.precio}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errores.precio}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  <Col xs={6}>
                    <Form.Group className="mb-3">
                      <Form.Label className="small fw-semibold">
                        Stock
                      </Form.Label>
                      <Form.Control
                        type="number"
                        name="stock"
                        placeholder="0"
                        value={form.stock}
                        onChange={handleChange}
                        isInvalid={!!errores.stock}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errores.stock}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label className="small fw-semibold">
                    Link de imagen (opcional)
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="imagenUrl"
                    placeholder="https://..."
                    value={form.imagenUrl}
                    onChange={handleChange}
                  />
                </Form.Group>

                <div className="d-grid gap-2">
                  <Button type="submit" className="btn-turquesa">
                    {editandoId !== null ? 'Guardar Cambios' : 'Agregar Producto'}
                  </Button>
                  {editandoId !== null && (
                    <Button
                      type="button"
                      variant="outline-secondary"
                      onClick={handleCancelarEdicion}
                    >
                      Cancelar
                    </Button>
                  )}
                </div>
              </Form>
            </div>
          </Col>

          {/* Tabla de registros */}
          <Col xs={12} lg={8}>
            <div className="bg-white p-3 rounded-4 border shadow-sm">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <h5 className="fw-bold mb-0">
                  Inventario ({listaVisible.length} mostrados)
                </h5>
                <Form.Check
                  type="switch"
                  id="switch-eliminados"
                  label="Mostrar eliminados lógicos"
                  checked={verEliminados}
                  onChange={(e) => setVerEliminados(e.target.checked)}
                />
              </div>

              <div className="table-responsive">
                <Table hover bordered align="middle" className="mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Código</th>
                      <th>Nombre</th>
                      <th>Categoría</th>
                      <th>Precio</th>
                      <th>Stock</th>
                      <th>Estado</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {listaVisible.length === 0 ? (
                      <tr>
                        <td colSpan="7" className="text-center py-4 text-muted">
                          No hay productos para mostrar.
                        </td>
                      </tr>
                    ) : (
                      listaVisible.map((prod) => (
                        <tr
                          key={prod.id}
                          className={!prod.activo ? 'table-secondary' : ''}
                        >
                          <td className="fw-semibold">{prod.codigo}</td>
                          <td>{prod.nombre}</td>
                          <td>{prod.categoria}</td>
                          <td>Bs {Number(prod.precio).toFixed(2)}</td>
                          <td>{prod.stock}</td>
                          <td>
                            {prod.activo ? (
                              <Badge bg="success">Activo</Badge>
                            ) : (
                              <Badge className="badge-coral">
                                Eliminado (Lógico)
                              </Badge>
                            )}
                          </td>
                          <td>
                            <div className="d-flex gap-1 flex-wrap">
                              <Button
                                size="sm"
                                variant="outline-primary"
                                onClick={() => handleEditar(prod)}
                              >
                                Editar
                              </Button>
                              {prod.activo ? (
                                <Button
                                  size="sm"
                                  variant="outline-danger"
                                  onClick={() =>
                                    handleEliminacionLogica(prod.id)
                                  }
                                >
                                  Eliminar
                                </Button>
                              ) : (
                                <Button
                                  size="sm"
                                  variant="outline-success"
                                  onClick={() => handleRestaurar(prod.id)}
                                >
                                  Restaurar
                                </Button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </Table>
              </div>
            </div>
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