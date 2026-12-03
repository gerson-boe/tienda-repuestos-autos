import React, { useState } from 'react';
import {
  Container,
  Row,
  Col,
  Navbar,
  Nav,
  Button,
  Card,
  Table,
  Badge
} from 'react-bootstrap';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { jsPDF } from 'jspdf';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const DATOS_REPORTE = [
  { codigo: 'REP-001', nombre: 'Filtro de Aire Deportivo', categoria: 'Repuestos', precio: 120.0, stock: 15, activo: true },
  { codigo: 'ACC-002', nombre: 'Luces LED H4 Súper Brillo', categoria: 'Accesorios', precio: 85.0, stock: 25, activo: true },
  { codigo: 'REP-003', nombre: 'Pastillas de Freno Delanteras', categoria: 'Repuestos', precio: 190.0, stock: 8, activo: true },
  { codigo: 'ACC-004', nombre: 'Cubre Asientos Pastel & Negro', categoria: 'Accesorios', precio: 240.0, stock: 10, activo: true },
  { codigo: 'REP-005', nombre: 'Bujías de Iridio (Juego x4)', categoria: 'Repuestos', precio: 160.0, stock: 20, activo: true },
  { codigo: 'ACC-007', nombre: 'Cámara de Retroceso HD', categoria: 'Accesorios', precio: 150.0, stock: 12, activo: true }
];

export default function Reportes() {
  const [productos] = useState(DATOS_REPORTE);

  const activos = productos.filter((p) => p.activo);
  const totalRepuestos = activos.filter((p) => p.categoria === 'Repuestos').length;
  const totalAccesorios = activos.filter((p) => p.categoria === 'Accesorios').length;
  const stockRepuestos = activos
    .filter((p) => p.categoria === 'Repuestos')
    .reduce((acc, p) => acc + p.stock, 0);
  const stockAccesorios = activos
    .filter((p) => p.categoria === 'Accesorios')
    .reduce((acc, p) => acc + p.stock, 0);

  // =========================================================================
  // [Req. 8] CONFIGURACIÓN DEL GRÁFICO ESTADÍSTICO
  // =========================================================================
  const dataGrafico = {
    labels: ['Repuestos', 'Accesorios'],
    datasets: [
      {
        label: 'Cantidad de Productos',
        data: [totalRepuestos, totalAccesorios],
        backgroundColor: ['rgba(0, 168, 150, 0.75)', 'rgba(255, 89, 100, 0.75)'],
        borderColor: ['rgb(0, 168, 150)', 'rgb(255, 89, 100)'],
        borderWidth: 2,
        borderRadius: 8
      },
      {
        label: 'Unidades en Stock',
        data: [stockRepuestos, stockAccesorios],
        backgroundColor: ['rgba(167, 139, 250, 0.75)', 'rgba(255, 183, 3, 0.75)'],
        borderColor: ['rgb(139, 92, 246)', 'rgb(245, 158, 11)'],
        borderWidth: 2,
        borderRadius: 8
      }
    ]
  };

  const opcionesGrafico = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: {
        display: true,
        text: 'Estadística de Inventario por Categoría'
      }
    }
  };

  // =========================================================================
  // [Req. 7] GENERACIÓN DE REPORTE EN PDF CON jsPDF
  // =========================================================================
  const descargarPDF = () => {
    const doc = new jsPDF();
    const fechaHoy = new Date().toLocaleString();

    doc.setFontSize(16);
    doc.text('Reporte de Inventario - Tienda de Repuestos y Accesorios', 14, 20);

    doc.setFontSize(10);
    doc.text('Materia: Programación WEB III', 14, 28);
    doc.text(`Fecha y hora: ${fechaHoy}`, 14, 34);
    doc.text(
      `Resumen: ${totalRepuestos} Repuestos (Stock: ${stockRepuestos}) | ${totalAccesorios} Accesorios (Stock: ${stockAccesorios})`,
      14,
      40
    );

    let y = 52;
    doc.setFontSize(11);
    doc.text('Codigo', 14, y);
    doc.text('Producto', 42, y);
    doc.text('Categoria', 120, y);
    doc.text('Precio', 155, y);
    doc.text('Stock', 180, y);

    doc.line(14, y + 2, 196, y + 2);
    y += 10;

    doc.setFontSize(10);
    activos.forEach((item) => {
      if (y > 275) {
        doc.addPage();
        y = 20;
      }
      doc.text(String(item.codigo), 14, y);
      doc.text(String(item.nombre).slice(0, 36), 42, y);
      doc.text(String(item.categoria), 120, y);
      doc.text(`Bs ${Number(item.precio).toFixed(2)}`, 155, y);
      doc.text(String(item.stock), 180, y);
      y += 8;
    });

    doc.save('reporte-repuestos-accesorios.pdf');
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar expand="lg" className="menu-pastel px-3 py-2 shadow-sm">
        <Navbar.Brand href="#/" className="fw-bold">
          <span className="badge badge-amarillo me-2">AUTO</span>
          Repuestos & Accesorios
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="menu-reportes" />
        <Navbar.Collapse id="menu-reportes">
          <Nav className="me-auto">
            <Nav.Link href="#/">Inicio</Nav.Link>
            <Nav.Link href="#/crud">Gestionar Repuestos (CRUD)</Nav.Link>
            <Nav.Link href="#/reportes" className="fw-semibold">
              Reportes y Gráficos
            </Nav.Link>
            {/* TODO [Req. 13]: Logs de Acceso */}
            <Nav.Link href="#/logs">Logs de Acceso</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Navbar>

      <Container className="my-4 flex-grow-1">
        <div className="p-4 mb-4 rounded-4 panel-filtros d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <h1 className="h4 fw-bold mb-1">
              Reportes en PDF y Gráficos Estadísticos
            </h1>
            <p className="mb-0 text-secondary">
              Visualiza métricas de tu tienda y exporta un reporte en formato PDF.
            </p>
          </div>
          <Button className="btn-turquesa" onClick={descargarPDF}>
            Descargar Reporte PDF
          </Button>
        </div>

        <Row className="g-4">
          {/* Gráfico estadístico */}
          <Col xs={12} lg={6}>
            <Card className="h-100 tarjeta-producto p-3">
              <Card.Body>
                <Bar data={dataGrafico} options={opcionesGrafico} />
              </Card.Body>
            </Card>
          </Col>

          {/* Vista previa de datos para el reporte */}
          <Col xs={12} lg={6}>
            <Card className="h-100 tarjeta-producto p-3">
              <Card.Body>
                <h5 className="fw-bold mb-3">
                  Datos Incluidos en el Reporte PDF
                </h5>
                <div className="table-responsive">
                  <Table hover size="sm" align="middle">
                    <thead className="table-light">
                      <tr>
                        <th>Código</th>
                        <th>Producto</th>
                        <th>Categoría</th>
                        <th>Stock</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activos.map((prod) => (
                        <tr key={prod.codigo}>
                          <td className="fw-semibold">{prod.codigo}</td>
                          <td>{prod.nombre}</td>
                          <td>
                            <Badge
                              bg={
                                prod.categoria === 'Repuestos'
                                  ? 'info'
                                  : 'warning'
                              }
                              text="dark"
                            >
                              {prod.categoria}
                            </Badge>
                          </td>
                          <td>{prod.stock}</td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              </Card.Body>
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