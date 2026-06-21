require('dotenv').config();
const express = require('express');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const sequelize = require('./database');

require('./models/Agendamento');

const laboratoriosRouter = require('./routes/laboratorios');
const alunosRouter = require('./routes/alunos');
const agendamentosRouter = require('./routes/agendamentos');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../../frontend')));

app.use('/laboratorios', laboratoriosRouter);
app.use('/alunos', alunosRouter);
app.use('/agendamentos', agendamentosRouter);

try {
  const swaggerDocument = require('../swagger.json');
  app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
} catch (e) {
  console.log('swagger.json não encontrado — rode "npm run swagger" para gerá-lo');
}

sequelize.sync({ alter: true })
  .then(() => {
    console.log('Banco de dados sincronizado.');
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
      console.log(`Interface disponível em http://localhost:${PORT}`);
      console.log(`Documentação disponível em http://localhost:${PORT}/docs`);
    });
  })
  .catch(err => {
    console.error('Erro ao sincronizar banco de dados:', err);
    process.exit(1);
  });
