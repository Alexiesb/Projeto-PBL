const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'Sistema de Agendamento de Laboratórios',
    description: 'API REST para gerenciamento de laboratórios, alunos e agendamentos',
    version: '1.0.0',
  },
  host: 'localhost:4000',
  schemes: ['http'],
  tags: [
    { name: 'Laboratórios', description: 'Endpoints para gerenciamento de laboratórios' },
    { name: 'Alunos', description: 'Endpoints para gerenciamento de alunos' },
    { name: 'Agendamentos', description: 'Endpoints para gerenciamento de agendamentos' },
  ],
};

const outputFile = './swagger.json';
const endpointsFiles = ['./src/app.js'];

swaggerAutogen(outputFile, endpointsFiles, doc);
