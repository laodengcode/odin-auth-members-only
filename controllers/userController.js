const { body, validationResult } = require('express-validator');
const passport = require('passport');
const User = require('../models/user');

exports.signUpGet = (req, res) => {
  res.render('sign-up-form', { title: 'Sign Up' });
};

exports.signUpPost = [
  body('firstName').trim().isLength({ min: 1 }).escape().withMessage('First name must be specified.'),
  body('lastName').trim().isLength({ min: 1 }).escape().withMessage('Last name must be specified.'),
  body('username').isEmail().normalizeEmail().withMessage('Invalid email.'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long.'),
  body('confirmPassword').custom((value, { req }) => {
    if (value !== req.body.password) {
      throw new Error('Passwords do not match.');
    }
    return true;
  }),

  async (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      res.render('sign-up-form', {
        title: 'Sign Up',
        user: req.body,
        errors: errors.array(),
      });
      return;
    }

    try {
      const user = await User.create({
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        username: req.body.username,
        password: req.body.password,
        isAdmin: req.body.isAdmin === 'on',
      });
      res.redirect('/log-in');
    } catch (err) {
      return next(err);
    }
  },
];

exports.logInGet = (req, res) => {
  res.render('log-in-form', { title: 'Log In' });
};

exports.logInPost = passport.authenticate('local', {
  successRedirect: '/',
  failureRedirect: '/log-in',
});

exports.logOut = (req, res) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    res.redirect('/');
  });
};

exports.joinClubGet = (req, res) => {
  res.render('join-club-form', { title: 'Join the Club' });
};

exports.joinClubPost = async (req, res, next) => {
  if (req.body.passcode === process.env.SECRET_PASSCODE) {
    try {
      await User.update({ membershipStatus: true }, { where: { id: req.user.id } });
      res.redirect('/');
    } catch (err) {
      return next(err);
    }
  } else {
    res.render('join-club-form', {
      title: 'Join the Club',
      error: 'Incorrect passcode.',
    });
  }
};
