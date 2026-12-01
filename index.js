'use strict';

const app = require('./app');
const mongoose = require('mongoose');
const port = process.env.PORT || 3977;

if (!process.env.MONGODB_URI) {
  throw new Error('MONGODB_URI is required');
}

mongoose.connect(process.env.MONGODB_URI).then(() => {
  app.listen(port, () => {
    console.log(`API listening on port ${port}`);
  });
}).catch(error => {
  console.error('Could not connect to MongoDB:', error.name);
  process.exitCode = 1;
});
