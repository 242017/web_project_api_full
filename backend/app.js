const express = require('express');
require('dotenv').config();
const cors = require('cors');
const { errors } = require('celebrate');
const mongoose = require('mongoose');
const routesUsers = require('./routes/users');
const routesCards = require('./routes/cards');
const auth = require('./middlewares/auth');
const { requestLogger, errorLogger } = require('./middlewares/logger');
const { login, createUser } = require('./controllers/users');
const {
  validateSignin,
  validateSignup,
} = require('./middlewares/validation');

const app = express();
const { PORT = 3000 } = process.env;

app.use(cors());
app.options('*', cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

mongoose.connect('mongodb://127.0.0.1:27017/aroundb');

app.get('/crash-test', () => {
  setTimeout(() => {
    throw new Error('El servidor va a caer');
  }, 0);
});

app.post('/signin', validateSignin, login);
app.post('/signup', validateSignup, createUser);

app.use(auth);

app.use('/users', routesUsers);
app.use('/cards', routesCards);

app.use((req, res) => {
  res.status(404).send({ message: 'Recurso no encontrado' });
});

app.use(errorLogger);
app.use(errors());

const errorHandler = (err, req, res, next) => {
  console.error(err);
  let { statusCode = 500 } = err;
  let { message } = err;

  if (err.name === 'ValidationError' || err.name === 'CastError') {
    statusCode = 400;
  }

  if (err.code === 11000) {
    statusCode = 409;
    message = 'El correo ya esta registrado';
  }

  res.status(statusCode).json({
    message: statusCode === 500 ? 'Error interno del servidor' : message,
  });
};

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}...`);
});
