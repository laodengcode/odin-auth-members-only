const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const messageController = require('../controllers/messageController');

/* GET home page. */
router.get('/', messageController.index);

// User routes
router.get('/sign-up', userController.signUpGet);
router.post('/sign-up', userController.signUpPost);
router.get('/log-in', userController.logInGet);
router.post('/log-in', userController.logInPost);
router.get('/log-out', userController.logOut);
router.get('/join-club', userController.joinClubGet);
router.post('/join-club', userController.joinClubPost);

// Message routes
router.get('/create-message', messageController.createMessageGet);
router.post('/create-message', messageController.createMessagePost);
router.post('/delete-message/:id', messageController.deleteMessagePost);

module.exports = router;
