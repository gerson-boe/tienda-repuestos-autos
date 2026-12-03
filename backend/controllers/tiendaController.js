let productos = [
  {
    id: 1,
    codigo: 'REP-001',
    nombre: 'Filtro de Aire Deportivo',
    categoria: 'Repuestos',
    precio: 120.0,
    stock: 15,
    activo: true
  },
  {
    id: 2,
    codigo: 'ACC-002',
    nombre: 'Luces LED H4 Súper Brillo',
    categoria: 'Accesorios',
    precio: 85.0,
    stock: 25,
    activo: true
  }
];

let logsAcceso = [
  {
    id: 1,
    usuario: 'admin@tienda.com',
    ip: '127.0.0.1',
    evento: 'ingreso',
    browser: 'Mozilla/5.0',
    fechaHora: new Date().toLocaleString()
  }
];

// Listar productos activos (o todos si ?incluirInactivos=true)
exports.listarProductos = (req, res) => {
  const incluirInactivos = req.query.incluirInactivos === 'true';
  const lista = incluirInactivos
    ? productos
    : productos.filter((p) => p.activo);
  res.json(lista);
};

// Crear producto
exports.crearProducto = (req, res) => {
  const { codigo, nombre, categoria, precio, stock } = req.body;
  if (!codigo || !nombre || !categoria || Number(precio) <= 0 || Number(stock) < 0) {
    return res.status(400).json({ mensaje: 'Datos inválidos en el producto.' });
  }
  const nuevo = {
    id: Date.now(),
    codigo: String(codigo).toUpperCase(),
    nombre: String(nombre),
    categoria: String(categoria),
    precio: Number(precio),
    stock: Number(stock),
    activo: true
  };
  productos.push(nuevo);
  res.status(201).json(nuevo);
};

// Eliminación lógica (Req. 3)
exports.eliminarLogicoProducto = (req, res) => {
  const id = Number(req.params.id);
  const encontrado = productos.find((p) => p.id === id);
  if (!encontrado) {
    return res.status(404).json({ mensaje: 'Producto no encontrado.' });
  }
  encontrado.activo = false;
  res.json({ mensaje: 'Eliminación lógica aplicada.', producto: encontrado });
};

// Registrar evento ingreso / salida y listar logs (Req. 13)
exports.listarLogs = (req, res) => {
  res.json(logsAcceso);
};

exports.registrarLog = (req, res) => {
  const { usuario, evento } = req.body;
  if (!usuario || !['ingreso', 'salida'].includes(evento)) {
    return res.status(400).json({ mensaje: 'Usuario y evento (ingreso/salida) requeridos.' });
  }
  const nuevoLog = {
    id: Date.now(),
    usuario,
    ip: req.ip || req.socket.remoteAddress || '127.0.0.1',
    evento,
    browser: req.headers['user-agent'] || 'Desconocido',
    fechaHora: new Date().toLocaleString()
  };
  logsAcceso.unshift(nuevoLog);
  res.status(201).json(nuevoLog);
};