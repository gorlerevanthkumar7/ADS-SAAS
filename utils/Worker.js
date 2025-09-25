// require('dotenv').config({ path: '../.env' });
const { Worker } = require('bullmq');
const ffmpeg = require('fluent-ffmpeg');
const path = require('path');
const fs = require('fs');
const db = require('../models');
const redisConnection = require('./RedisCache')

const worker = new Worker('renderQueue', async job => {
  const { jobId, projectId, inputPath } = job.data;

  await db.Job.update({ status: 'processing' }, { where: { id: jobId } });

  const outputDir = path.join(__dirname, '../outputs');
  if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);

  const outputFile = path.join(outputDir, `rendered_${path.basename(inputPath)}`);
const inputFilePath = path.resolve(__dirname, "../"+job.data.inputPath);

  return new Promise((resolve, reject) => {
    ffmpeg(inputFilePath)
      .videoFilters({
        filter: 'drawtext',
        options: {
          fontfile: '/path/to/font.ttf',
          text: 'Rendered Compressed',
          fontsize: 48,
          fontcolor: 'white',
          x: '(w-text_w)/2',
          y: '(h-text_h)/2'
        }
      })
      .on('end', async () => {
        await db.Job.update({ status: 'done' }, { where: { id: jobId } });
        resolve();
      })
      .on('error', async err => {
        await db.Job.update({ status: 'failed' }, { where: { id: jobId } });
        reject(err);
      })
      .save(outputFile);
  });
}, { connection:redisConnection });

worker.on('completed', job => {
  console.log(`Render job ${job.id} completed`);
});

worker.on('failed', (job, err) => {
  console.error(`Render job ${job.id} failed`, err);
});
