const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/db");

const User = sequelize.define(
  "User",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "Name is required",
        },
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: {
          msg: "Please provide a valid email address",
        },
      },
      set(value) {
        this.setDataValue("email", value.toLowerCase().trim());
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    gender: {
      type: DataTypes.ENUM("male", "female", "others"),
      allowNull: false,
      validate: {
        isIn: {
          args: [["male", "female", "others"]],
          msg: "Gender must be male, female, or others",
        },
      },
    },
    role: {
      type: DataTypes.ENUM("super-admin", "admin", "manager"),
      allowNull: false,
      validate: {
        isIn: {
          args: [["super-admin", "admin", "manager"]],
          msg: "Role must be super-admin, admin, or manager",
        },
      },
    },
    createdBy: {
      type: DataTypes.ENUM("super-admin", "admin", "manager"),
      allowNull: true,
      validate: {
        isIn: {
          args: [["super-admin", "admin", "manager"]],
          msg: "CreatedBy must be super-admin, admin, or manager",
        },
      },
    },
  },
  {
    timestamps: true,
    tableName: "users",
  }
);

module.exports = User;
