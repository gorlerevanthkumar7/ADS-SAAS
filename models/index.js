const { Sequelize, DataTypes } = require("sequelize");
const { Client } = require("pg");
require("dotenv").config();

const db = {};

async function init() {
  const client = new Client({
    user: process.env.DBUSER,
    host: process.env.DBHOST,
    password: process.env.DBPASSWORD,
    port: process.env.DBPORT,
    database: "postgres",
  });

  await client.connect();

  const dbName = process.env.DBSCHEMA;
  const result = await client.query(
    `SELECT 1 FROM pg_database WHERE datname = $1`,
    [dbName]
  );

  if (result.rowCount === 0) {
    console.log(`Database "${dbName}" does not exist. Creating...`);
    await client.query(`CREATE DATABASE "${dbName}"`);
    console.log(`Database "${dbName}" created successfully`);
  } else {
    console.log(`Database "${dbName}" already exists`);
  }

  await client.end();

  const sequelize = new Sequelize(
    process.env.DBSCHEMA,
    process.env.DBUSER,
    process.env.DBPASSWORD,
    {
      host: process.env.DBHOST,
      dialect: process.env.DBDIALECT,
      logging: false,
    }
  );

  try {
    await sequelize.authenticate();
    console.log("Sequelize connection successful");
  } catch (err) {
    console.error("Sequelize connection failed:", err);
  }

  db.Sequelize = Sequelize;
  db.sequelize = sequelize;

  db.Project = require("./Project.models")(sequelize, DataTypes);
  db.Asset = require("./Asset.models")(sequelize, DataTypes);
  db.Job = require("./Job.models")(sequelize, DataTypes);
  db.Analytics = require("./Analytics.models")(sequelize, DataTypes);

  db.Project.hasMany(db.Asset, { foreignKey: "p_id", as: "asset_details" });
  db.Asset.belongsTo(db.Project, { foreignKey: "p_id", as: "project_details" });

  db.Project.hasMany(db.Job, { foreignKey: "p_id", as: "job_details" });
  db.Job.belongsTo(db.Project, { foreignKey: "p_id", as: "project_details" });

  db.Project.hasMany(db.Analytics, { foreignKey: "projectId", as: "analytics" });
  db.Analytics.belongsTo(db.Project, { foreignKey: "projectId", as: "project_details" });

  await sequelize.sync({ alter: true });
  console.log("SYNC DONE");
}

init();

module.exports = db;
