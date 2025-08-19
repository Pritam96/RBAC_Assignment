const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/db");

const Task = sequelize.define(
  "Task",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "Task name is required",
        },
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "Task description is required",
        },
      },
    },
    taskType: {
      type: DataTypes.JSON,
      allowNull: false,
    },
    createdBy: {
      type: DataTypes.ENUM("super-admin", "admin", "manager"),
      allowNull: false,
      validate: {
        isIn: {
          args: [["super-admin", "admin", "manager"]],
          msg: "CreatedBy must be super-admin, admin, or manager",
        },
      },
    },
    startDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
    },
  },
  {
    timestamps: true,
    tableName: "tasks",
  }
);

module.exports = Task;
