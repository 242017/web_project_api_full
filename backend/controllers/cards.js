const Card = require('../models/card');

const handlerError = () => {
  const error = new Error('Card not found');
  error.statusCode = 404;
  throw error;
};

const getCards = (req, res, next) => {
  Card.find({})
    .then((cards) => res.send(cards))
    .catch(next);
};

const getCard = (req, res, next) => {
  Card.findById(req.params.cardId)
    .orFail(() => handlerError())
    .then((card) => {
      res.send(card);
    })
    .catch(next);
};

const likeCard = (req, res, next) => {
  Card.findByIdAndUpdate(req.params.cardId, { $addToSet: { likes: req.user._id } }, { new: true })
    .orFail(() => handlerError())
    .then((card) => res.send(card))
    .catch(next);
};

const dislikeCard = (req, res, next) => {
  Card.findByIdAndUpdate(req.params.cardId, { $pull: { likes: req.user._id } }, { new: true })
    .orFail(() => handlerError())
    .then((card) => res.send(card))
    .catch(next);
};

const createCard = (req, res, next) => {
  const { name, link } = req.body;

  Card.create({ name, link, owner: req.user._id })
    .then((card) => res.status(201).send(card))
    .catch(next);
};

const deleteCard = (req, res, next) => {
  Card.findById(req.params.cardId)
    .orFail(() => handlerError())
    .then((card) => {
      if (card.owner.toString() !== req.user._id) {
        const error = new Error('No puedes eliminar tarjetas de otros usuarios');
        error.statusCode = 403;
        throw error;
      }

      return Card.findByIdAndDelete(req.params.cardId)
        .then(() => res.send(card));
    })
    .catch(next);
};

module.exports = {
  getCards,
  getCard,
  likeCard,
  createCard,
  deleteCard,
  dislikeCard,
};
