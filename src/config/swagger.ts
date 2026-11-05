import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';
import path from 'path';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'EstudeMy API',
      version: '1.0.0',
      description: 'Documentação da API do EstudeMy',
    },
    servers: [
      {
        url: '/',
        description: 'Servidor Atual',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
        ApiKeyAuth: {
          type: 'apiKey',
          in: 'header',
          name: 'x-api-key',
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: [
    path.join(__dirname, '../routes/*.[jt]s'),
    path.join(__dirname, '../docs/*.yaml'),
    path.join(__dirname, '../../src/docs/*.yaml'),
  ],
};

const swaggerSpec: any = swaggerJsdoc(options);

if (swaggerSpec && swaggerSpec.paths) {
  delete swaggerSpec.paths.openapi;
  delete swaggerSpec.paths.info;
}

export const setupSwagger = (app: Express) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};
