const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    image: {
      type: String,
      default: null,
    },
    gender: {
      type: String,
      required: true,
      enum: ["male", "female", "others"],
    },
    role: {
      type: String,
      required: true,
      enum: ["super-admin", "admin", "manager"],
    },
    createdBy: {
      type: String,
      enum: ["super-admin", "admin", "manager"],
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", UserSchema);
module.exports = User;
