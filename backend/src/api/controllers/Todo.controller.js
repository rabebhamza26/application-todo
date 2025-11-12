const db = require('../../database/db.config');
const Todo = db.todos;
// Création d'une todo
exports.create = async (req, res) => {
  try {
    const { title, description, dueDate, priority, tags } = req.body;
    if (!title) return res.status(400).json({ message: 'Le champ title est requis.' });

    const todo = new Todo({
      title,
      description: description || '',
      dueDate: dueDate ? new Date(dueDate) : null,
      priority: priority || 'low',
      tags: Array.isArray(tags) ? tags : (tags ? [tags] : [])
    });

    const saved = await todo.save();
    return res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// Récupérer toutes les todos (possibilité de filtrer ?completed=true)
exports.findAll = async (req, res) => {
  try {
    const filter = {};
    if (req.query.completed !== undefined) {
      filter.completed = req.query.completed === 'true';
    }
    // support tri: ?sort=createdAt:desc OR ?sort=priority:asc
    let query = Todo.find(filter);
    if (req.query.sort) {
      const [field, direction] = req.query.sort.split(':');
      query = query.sort({ [field]: direction === 'desc' ? -1 : 1 });
    } else {
      query = query.sort({ createdAt: -1 });
    }

    const todos = await query.exec();
    return res.json(todos);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// Récupérer une todo par id
exports.findOne = async (req, res) => {
  try {
    const id = req.params.id;
    const todo = await Todo.findById(id);
    if (!todo) return res.status(404).json({ message: 'Tâche non trouvée' });
    return res.json(todo);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// Mettre à jour une todo
exports.update = async (req, res) => {
  try {
    const id = req.params.id;
    const updates = {};
    const allowed = ['title','description','completed','dueDate','priority','tags'];
    allowed.forEach(key => {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    });

    if (updates.dueDate) updates.dueDate = new Date(updates.dueDate);

    const updated = await Todo.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Tâche non trouvée pour mise à jour' });
    return res.json(updated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

// Supprimer une todo
exports.delete = async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await Todo.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'Tâche non trouvée' });
    return res.json({ message: 'Tâche supprimée', todo: deleted });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};
