const express = require('express');
const cors = require('cors');
const app = express();
const db = require('./src/database/db.config'); // important

const PORT = 3000;

// Middlewares
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Connexion MongoDB
db.mongoose
  .connect(db.url)
  .then(() => console.log("✅ Connecté à MongoDB"))
  .catch((err) => console.log("❌ Erreur connexion MongoDB :", err));

// Routes API
require('./src/api/routes/routes')(app);


app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé: http://localhost:${PORT}`);
});
