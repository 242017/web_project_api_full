const mongoose = require('mongoose');
const validator = require('validator');

const requiredMessage = 'El campo {PATH} es obligatorio.';
const minlengthMessage = 'El campo {PATH} debe tener al menos {MINLENGTH} caracteres.';
const maxlengthMessage = 'El campo {PATH} debe tener como máximo {MAXLENGTH} caracteres.';
const urlMessage = 'El campo {PATH} debe ser una URL válida.';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    default: 'Jacques Cousteau',
    minlength: [2, minlengthMessage],
    maxlength: [30, maxlengthMessage],
  },
  about: {
    type: String,
    default: 'Explorador',
    minlength: [2, minlengthMessage],
    maxlength: [30, maxlengthMessage],
  },
  avatar: {
    type: String,
    default: 'https://pictures.s3.yandex.net/resources/jacques-cousteau_1604399756.png',
    validate: {
      validator: (v) => validator.isURL(v),
      message: urlMessage,
    },
  },
  email: {
    type: String,
    required: [true, requiredMessage],
    unique: true,
    validate: {
      validator: (v) => validator.isEmail(v),
      message: 'El campo email debe ser un correo valido.',
    },
  },
  password: {
    type: String,
    required: [true, requiredMessage],
    select: false,
  },
});

module.exports = mongoose.model('user', userSchema);
