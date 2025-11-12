module.exports = app => {
    const router = require('express').Router();
    const todoController = require('../controllers/Todo.controller');

    router.post('/todos', todoController.create);
    router.get('/todos', todoController.findAll);
    router.get('/todos/:id', todoController.findOne);
    router.put('/todos/:id', todoController.update);
    router.delete('/todos/:id', todoController.delete);

    app.use('/api', router);
}

