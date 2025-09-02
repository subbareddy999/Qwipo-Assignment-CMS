const express = require('express');
const cors = require('cors');
const db = require('./database.js');

const customerRoutes = require('./routes/customerRoutes');
const addressRoutes = require('./routes/addressRoutes');

const app = express();

app.use(cors());
app.use(express.json());

const logger = (req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
};
app.use(logger);

app.get('/', (req, res) => {
  res.json({ message: "Hello from the Customer Manager API!" });
});

app.use('/api/customers', customerRoutes);
app.use('/api/addresses', addressRoutes);

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

module.exports = app;
