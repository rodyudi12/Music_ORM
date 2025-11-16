const { Sequelize, DataTypes } = require("sequelize");
require("dotenv").config();

const env = process.env.NODE_ENV || "development";

const db = new Sequelize({
  dialect: env === "production" ? process.env.PROD_DB_DIALECT : process.env.DEV_DB_DIALECT,
  storage: env === "production" ? process.env.PROD_DB_NAME : process.env.DEV_DB_NAME,
  logging: console.log
});

// Track model
const Track = db.define("Track", {
  trackId: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  songTitle: { type: DataTypes.STRING, allowNull: false },
  artistName: { type: DataTypes.STRING, allowNull: false },
  albumName: { type: DataTypes.STRING, allowNull: false },
  genre: { type: DataTypes.STRING, allowNull: false },
  duration: { type: DataTypes.INTEGER },
  releaseYear: { type: DataTypes.INTEGER }
});

// Initialize Database
async function initDB() {
  try {
    await db.authenticate();
    console.log("Connected to database.");
    await db.sync({ force: true });
    console.log("Database and tables created.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
}

module.exports = { db, Track, initDB };
