'use strict'

//Imports
const express = require('express');
const cors = require('cors');


//Instances
const app = express();
app.use(cors());


//Routes
const user_routes = require('./routes/user');


app.use(express.urlencoded({
  extended: false
}));
app.use(express.json());

//Bese routes
app.use('/api', user_routes);


module.exports = app;