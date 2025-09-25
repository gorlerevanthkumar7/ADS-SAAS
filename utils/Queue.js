const { Queue } = require('bullmq');
const redisConnection = require('./RedisCache');

const renderQueue = new Queue('renderQueue', {
  connection: redisConnection,
});

module.exports = renderQueue ;
