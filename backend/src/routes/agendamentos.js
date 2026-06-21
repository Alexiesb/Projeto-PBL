const { Router } = require('express');
const Agendamento = require('../models/Agendamento');
const Laboratorio = require('../models/Laboratorio');
const Aluno = require('../models/Aluno');
const router = Router();

router.get('/', async (req, res) => {
  /*
    #swagger.tags = ['Agendamentos']
    #swagger.summary = 'Lista todos os agendamentos (inclui Laboratório e Aluno)'
    #swagger.responses[200] = { description: 'Lista de agendamentos retornada com sucesso' }
  */
  try {
    const agendamentos = await Agendamento.findAll({
      include: [{ model: Laboratorio }, { model: Aluno }],
    });
    res.json(agendamentos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  /*
    #swagger.tags = ['Agendamentos']
    #swagger.summary = 'Busca um agendamento pelo ID'
    #swagger.responses[200] = { description: 'Agendamento encontrado' }
    #swagger.responses[404] = { description: 'Agendamento não encontrado' }
  */
  try {
    const agendamento = await Agendamento.findByPk(req.params.id, {
      include: [{ model: Laboratorio }, { model: Aluno }],
    });
    if (!agendamento) return res.status(404).json({ error: 'Agendamento não encontrado' });
    res.json(agendamento);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  /*
    #swagger.tags = ['Agendamentos']
    #swagger.summary = 'Cria um novo agendamento'
    #swagger.parameters['body'] = {
      in: 'body',
      required: true,
      schema: {
        laboratorio_id: 1,
        aluno_id: 1,
        inicio: '2024-06-01T08:00:00Z',
        fim: '2024-06-01T10:00:00Z',
        motivo: 'Projeto de pesquisa'
      }
    }
    #swagger.responses[201] = { description: 'Agendamento criado com sucesso' }
    #swagger.responses[400] = { description: 'Dados inválidos' }
  */
  try {
    const { laboratorio_id, aluno_id, inicio, fim, motivo } = req.body;
    const agendamento = await Agendamento.create({ laboratorio_id, aluno_id, inicio, fim, motivo });
    res.status(201).json(agendamento);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  /*
    #swagger.tags = ['Agendamentos']
    #swagger.summary = 'Atualiza um agendamento existente'
    #swagger.responses[200] = { description: 'Agendamento atualizado com sucesso' }
    #swagger.responses[404] = { description: 'Agendamento não encontrado' }
  */
  try {
    const agendamento = await Agendamento.findByPk(req.params.id);
    if (!agendamento) return res.status(404).json({ error: 'Agendamento não encontrado' });
    await agendamento.update(req.body);
    res.json(agendamento);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  /*
    #swagger.tags = ['Agendamentos']
    #swagger.summary = 'Remove um agendamento'
    #swagger.responses[204] = { description: 'Agendamento removido com sucesso' }
    #swagger.responses[404] = { description: 'Agendamento não encontrado' }
  */
  try {
    const agendamento = await Agendamento.findByPk(req.params.id);
    if (!agendamento) return res.status(404).json({ error: 'Agendamento não encontrado' });
    await agendamento.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
