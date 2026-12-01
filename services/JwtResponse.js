'use strict'

const jwt = require('jsonwebtoken');
const SECRET_KEY = process.env.JWT_SECRET;
if (!SECRET_KEY || Buffer.byteLength(SECRET_KEY, 'utf8') < 32) {
  throw new Error('JWT_SECRET must be at least 32 bytes');
}

exports.createToken = function (user) {
  var accessToken = jwt.sign({
      subid: user._id,
      name: user.name,
      surname: user.surname,
      email: user.email,
      role: user.role,
      image: user.image,
    },
    SECRET_KEY, {
      algorithm: 'HS256',
      expiresIn: '24h'
    });

  return accessToken;
};