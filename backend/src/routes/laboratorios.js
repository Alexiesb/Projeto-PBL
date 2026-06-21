const { Router } = require('express');
const Laboratorio = require('../models/Laboratorio');
const router = Router();

router.get('/', async (req, res) => {
  /*
    #swagger.tags = ['Laboratórios']
    #swagger.summary = 'Lista todos os laboratórios'
    #swagger.responses[200] = { description: 'Lista de laboratórios retornada com sucesso' }
  */
  try {
    const laboratorios = await Laboratorio.findAll();
    res.json(laboratorios);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  /*
    #swagger.tags = ['Laboratórios']
    #swagger.summary = 'Busca um laboratório pelo ID'
    #swagger.responses[200] = { description: 'Laboratório encontrado' }
    #swagger.responses[404] = { description: 'Laboratório não encontrado' }
  */
  try {
    const lab = await Laboratorio.findByPk(req.params.id);
    if (!lab) return res.status(404).json({ error: 'Laboratório não encontrado' });
    res.json(lab);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  /*
    #swagger.tags = ['Laboratórios']
    #swagger.summary = 'Cadastra um novo laboratório'
    #swagger.parameters['body'] = {
      in: 'body',
      required: true,
      schema: { nome: 'Lab. Informática A', capacidade: 30, localizacao: 'Bloco B - Sala 201' }
    }
    #swagger.responses[201] = { description: 'Laboratório criado com sucesso' }
    #swagger.responses[400] = { description: 'Dados inválidos' }
  */
  try {
    const { nome, capacidade, localizacao } = req.body;
    const lab = await Laboratorio.create({ nome, capacidade, localizacao });
    res.status(201).json(lab);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  /*
    #swagger.tags = ['Laboratórios']
    #swagger.summary = 'Atualiza um laboratório existente'
    #swagger.responses[200] = { description: 'Laboratório atualizado com sucesso' }
    #swagger.responses[404] = { description: 'Laboratório não encontrado' }
  */
  try {
    const lab = await Laboratorio.findByPk(req.params.id);
    if (!lab) return res.status(404).json({ error: 'Laboratório não encontrado' });
    await lab.update(req.body);
    res.json(lab);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  /*
    #swagger.tags = ['Laboratórios']
    #swagger.summary = 'Remove um laboratório'
    #swagger.responses[204] = { description: 'Laboratório removido com sucesso' }
    #swagger.responses[404] = { description: 'Laboratório não encontrado' }
  */
  try {
    const lab = await Laboratorio.findByPk(req.params.id);
    if (!lab) return res.status(404).json({ error: 'Laboratório não encontrado' });
    await lab.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
