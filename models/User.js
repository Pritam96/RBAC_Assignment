const mongoose = require("mongoose");

const UserSchema = mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, select: false },
  image: { type: String },
  gender: { type: String, enum: ["male", "female", "others"] },
  role: { type: String, enum: ["super-admin", "admin", "manager"] },
  createdBy: { type: String, enum: ["super-admin", "admin", "manager"] },
});

export const User = mongoose.model(UserSchema, "User");
