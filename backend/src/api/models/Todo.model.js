module.exports = (mongoose) => {
  const Schema = mongoose.Schema;

  const TodoSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String, default: '' },
    completed: { type: Boolean, default: false },
    dueDate: { type: Date, default: null },
    priority: { type: String, enum: ['low','medium','high'], default: 'low' },
    tags: { type: [String], default: [] },
    createdAt: { type: Date, default: Date.now }
  }, {
    timestamps: true
  });

  // Méthode pour transformer la réponse JSON
  TodoSchema.method('toJSON', function() {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;
  });

  return mongoose.model('Todo', TodoSchema);
};
