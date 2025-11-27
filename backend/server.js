const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors({ origin: 'http://localhost:3000' })); // autorise frontend local
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true, useUnifiedTopology: true
})
.then(() => console.log('MongoDB connecté'))
.catch((err) => {
  console.error('Erreur de connexion à MongoDB:', err.message);
  process.exit(1);
});

const tasksRouter = require('./routes/tasks');
app.use('/api/tasks', tasksRouter);

app.get('/', (req, res) => res.send('API ToDo OK'));

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
