require("dotenv").config({ path: "../.env" });

const coursesData = require("./db.js");
const mongoose = require("mongoose");
const Course = require("../model/schema.js");



async function initDB() {
  try {
    // 1️⃣ Connect DB
    await mongoose.connect(process.env.DB_URL);
    console.log("DB connected");

    // 2️⃣ Clear old data
    await Course.deleteMany({});
    console.log("Old data cleared");

    // 3️⃣ Insert fresh data
    await Course.insertMany(coursesData);
    console.log("Raw data inserted");

  } catch (err) {
    console.error("DB init failed:", err);
  } finally {
    // 4️⃣ Close connection ALWAYS
    await mongoose.connection.close();
    console.log("DB connection closed");
  }
}

initDB();