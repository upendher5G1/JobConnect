import dns from "node:dns";
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

const setAdminPassword = async () => {
  try {
    const email = process.env.ADMIN_EMAIL;
    const newPassword = process.env.ADMIN_PASSWORD;

    if (!process.env.MONGO_URI || !email || !newPassword) {
      throw new Error("Missing MONGO_URI, ADMIN_EMAIL, or ADMIN_PASSWORD");
    }

    if (newPassword.length < 8 || newPassword.length > 72) {
      throw new Error("Password must contain 8–72 characters");
    }
    dns.setServers(["8.8.8.8", "1.1.1.1"]);

    await mongoose.connect(process.env.MONGO_URI);

    const hashedPassword = await bcrypt.hash(newPassword, 12);

    const result = await User.updateOne(
      { email: email.trim().toLowerCase(), role: "admin" },
      { $set: { password: hashedPassword } }
    );

    if (result.matchedCount === 0) {
      throw new Error("Admin account not found. Check the email and role.");
    }

    console.log("Admin password updated successfully!");
  } catch (error) {
    console.error("Error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

setAdminPassword();
