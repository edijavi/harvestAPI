'use strict';

const jwt = require('../services/JwtResponse');
const bcrypt = require('bcryptjs');
const User = require('../models/user');

function sendSession(res, user) {
  const account = user.toObject();
  delete account.password;
  return res.status(200).send({
    user: account,
    access_token: jwt.createToken(user),
    expires_in: '24h'
  });
}

async function loginUser(req, res) {
  const {email, password} = req.body || {};
  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).send('Email and password are required');
  }

  try {
    const user = await User.findOne({email});
    if (!user) return res.status(404).send('User not found!');
    if (!await bcrypt.compare(password, user.password)) {
      return res.status(401).send('Password not valid!');
    }
    return sendSession(res, user);
  } catch (error) {
    return res.status(500).send('Server error!');
  }
}

async function register(req, res) {
  const {name, surname, email, password} = req.body || {};
  if (typeof password !== 'string' || !password) {
    return res.status(200).send({message: 'Type the password'});
  }
  if (![name, surname, email].every(field => typeof field === 'string' && field)) {
    return res.status(200).send({message: 'Complete all the fields'});
  }

  try {
    const user = await User.create({
      name, surname, email,
      password: await bcrypt.hash(password, 8),
      role: 'ROLE_USER',
      image: 'null'
    });
    return sendSession(res, user);
  } catch (error) {
    return res.status(500).send({message: 'Error during the saving process'});
  }
}

module.exports = {loginUser, register};
