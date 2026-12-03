const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const tiendaRoutes = require('./routes/tiendaRoutes');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Documentación Swagger (Req. 15)
const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'API Tienda de Repuestos y Accesorios de Autos',
    version: '1.0.0',
    description: 'Documentación de endpoints para Programación WEB III'
  },
  paths: {
    '/api/productos': {
      get: {
        summary: 'Listar productos activos',
        responses: { 200: { description: 'Lista de productos' } }
      },
      post: {
        summary: 'Crear nuevo producto',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  codigo: { type: 'string', example: 'REP-010' },
                  nombre: { type: 'string', example: 'Amortiguador' },
                  categoria: { type: 'string', example: 'Repuestos' },
                  precio: { type: 'number', example: 210 },
                  stock: { type: 'integer', example: 10 }
                }
              }
            }
          }
        },
        responses: { 201: { description: 'Producto creado' } }
      }
    },
    '/api/productos/{id}/eliminar-logico': {
      patch: {
        summary: 'Eliminación lógica de producto',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer' }
          }
        ],
        responses: { 200: { description: 'Producto marcado como inactivo' } }
      }
    },
    '/api/logs': {
      get: {
        summary: 'Listar logs de acceso',
        responses: { 200: { description: 'Historial de ingresos y salidas' } }
      },
      post: {
        summary: 'Registrar ingreso o salida',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  usuario: { type: 'string', example: 'admin@tienda.com' },
                  evento: { type: 'string', enum: ['ingreso', 'salida'] }
                }
              }
            }
          }
        },
        responses: { 201: { description: 'Log registrado' } }
      }
    }
  }
};

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use('/api', tiendaRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  console.log(`Swagger disponible en http://localhost:${PORT}/api-docs`);
});