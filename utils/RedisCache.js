const Redis = require('ioredis');
require("dotenv").config();
const redisConnection = new Redis({
  host: process.env.REDISHOST,
  port: process.env.REDISPORT,
  maxRetriesPerRequest: null,
});

module.exports = redisConnection;
