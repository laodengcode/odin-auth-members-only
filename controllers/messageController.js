const { body, validationResult } = require('express-validator');
const Message = require('../models/message');
const User = require('../models/user');

exports.index = async (req, res, next) => {
  try {
    const messages = await Message.findAll({
      include: User,
      order: [['createdAt', 'DESC']],
    });
    res.render('index', { title: 'Members Only', user: req.user, messages });
  } catch (err) {
    return next(err);
  }
};

exports.createMessageGet = (req, res) => {
  res.render('create-message-form', { title: 'Create Message' });
};

exports.createMessagePost = [
  body('title').trim().isLength({ min: 1 }).escape().withMessage('Title must be specified.'),
  body('text').trim().isLength({ min: 1 }).escape().withMessage('Text must be specified.'),

  async (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      res.render('create-message-form', {
        title: 'Create Message',
        message: req.body,
        errors: errors.array(),
      });
      return;
    }

    try {
      await Message.create({
        title: req.body.title,
        text: req.body.text,
        UserId: req.user.id,
      });
      res.redirect('/');
    } catch (err) {
      return next(err);
    }
  },
];

exports.deleteMessagePost = async (req, res, next) => {
  try {
    if (req.user.isAdmin) {
      await Message.destroy({ where: { id: req.params.id } });
    }
    res.redirect('/');
  } catch (err) {
    return next(err);
  }
};
