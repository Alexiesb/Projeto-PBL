const { Router } = require('express');
const Aluno = require('../models/Aluno');
const router = Router();

router.get('/', async (req, res) => {
  /*
    #swagger.tags = ['Alunos']
    #swagger.summary = 'Lista todos os alunos'
    #swagger.responses[200] = { description: 'Lista de alunos retornada com sucesso' }
  */
  try {
    const alunos = await Aluno.findAll();
    res.json(alunos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  /*
    #swagger.tags = ['Alunos']
    #swagger.summary = 'Busca um aluno pelo ID'
    #swagger.responses[200] = { description: 'Aluno encontrado' }
    #swagger.responses[404] = { description: 'Aluno não encontrado' }
  */
  try {
    const aluno = await Aluno.findByPk(req.params.id);
    if (!aluno) return res.status(404).json({ error: 'Aluno não encontrado' });
    res.json(aluno);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  /*
    #swagger.tags = ['Alunos']
    #swagger.summary = 'Cadastra um novo aluno'
    #swagger.parameters['body'] = {
      in: 'body',
      required: true,
      schema: { nome: 'Maria Souza', email: 'maria@aluno.edu.br', matricula: '2024001' }
    }
    #swagger.responses[201] = { description: 'Aluno criado com sucesso' }
    #swagger.responses[400] = { description: 'Dados inválidos' }
  */
  try {
    const { nome, email, matricula } = req.body;
    const aluno = await Aluno.create({ nome, email, matricula });
    res.status(201).json(aluno);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  /*
    #swagger.tags = ['Alunos']
    #swagger.summary = 'Atualiza um aluno existente'
    #swagger.responses[200] = { description: 'Aluno atualizado com sucesso' }
    #swagger.responses[404] = { description: 'Aluno não encontrado' }
  */
  try {
    const aluno = await Aluno.findByPk(req.params.id);
    if (!aluno) return res.status(404).json({ error: 'Aluno não encontrado' });
    await aluno.update(req.body);
    res.json(aluno);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  /*
    #swagger.tags = ['Alunos']
    #swagger.summary = 'Remove um aluno'
    #swagger.responses[204] = { description: 'Aluno removido com sucesso' }
    #swagger.responses[404] = { description: 'Aluno não encontrado' }
  */
  try {
    const aluno = await Aluno.findByPk(req.params.id);
    if (!aluno) return res.status(404).json({ error: 'Aluno não encontrado' });
    await aluno.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
