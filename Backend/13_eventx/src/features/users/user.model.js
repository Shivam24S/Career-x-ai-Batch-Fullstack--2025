import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { email } from "zod";

const userSchema = new mongoose.Schema(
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
      trim: true,
    },
    password: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    role: {
      type: String,
      enum: ["customer", "admin", "organizer", "staff"],
      default: "customer",
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: String,
      enum: ["active", "inactive", "disabled"],
      default: "active",
    },
  },
  {
    timestamps: true,
  },
);

userSchema.pre("save", async function () {
  try {
    const user = this;

    if (user.isModified("password")) {
      user.password = await bcrypt.hash(user.password, 8);
    }
  } catch (error) {
    console.log(error);
  }
});

userSchema.statics.findByCredential = async function (email, password) {
  try {
    const user = await this.findOne({ email });

    console.log("user", user);

    if (!user) {
      throw new Error("unable to login");
    }

    const isMatched =  bcrypt.compare(user.password, password);

    if (!isMatched) {
      throw new Error("unable to login");
    }

    return user;
  } catch (error) {
    console.log(error);
  }
};

const User = mongoose.model("User", userSchema);

export default User;
