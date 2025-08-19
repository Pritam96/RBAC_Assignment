const { Sequelize } = require("sequelize");
const dotenv = require("dotenv");

dotenv.config();

const sequelize = new Sequelize(
  process.env.MYSQL_DB,
  process.env.MYSQL_USER,
  process.env.MYSQL_PASSWORD,
  {
    host: process.env.MYSQL_HOST || "localhost",
    dialect: "mysql",
    logging: false,
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("MySQL connected with Sequelize");
    await sequelize.sync();
    console.log("Database synchronized");
  } catch (error) {
    console.error("MySQL connection failed! Error:", error);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };
