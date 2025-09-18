const {Pool} = require('pg');
const dotenv = require('dotenv').config();

const pool = new Pool({
  host: process.env.PG_HOST, //need to set in .env file
  port: process.env.PG_PORT, //need to set in .env file
  user: process.env.PG_USER, //need to set in .env file
  password: process.env.PG_PASSWORD, //need to set in .env file
  database: process.env.PG_DATABASE, //need to set in .env file
});

module.exports = pool;
