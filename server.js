require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const cors = require('cors');
const Course = require("./model/schema.js"); //course model

const app = express();

// view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// middlewares
app.use((req,res,next)=>{
  console.log('got req.');
  next();
})
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors({
  origin: "*", 
  methods: ["GET", "POST", "PUT", "DELETE"],
  
}));



async function main() {
  try {
    await mongoose.connect(process.env.DB_URL);
   
  } catch (err) {
    console.error("DB connection failed", err);
  }
}





//api Route *************************************************
// health route
app.get("/api/health", (req, res) => {
  res.json({ status: "OK" });
});

//all course
app.get("/api/courses", async(req,res)=>{
    allCourses = await Course.find();
    res.json(allCourses);
})


//Get Course by filter
app.post("/api/recommend", async (req, res) => {
  const { stream, minMarks, maxMarks, interests = [] } = req.body;

  if (!stream || minMarks === undefined || maxMarks === undefined) {
    return res.status(400).json({ error: "Invalid input" });
  }

  const query = {
    streamAllowed: { $in: [stream] },
    minMarks: { $lte: maxMarks }
  };

  if (interests.length) {
    query.interests = { $in: interests };
  }

  const courses = await Course.find(query).select(
    "name minMarks careerPaths description"
  );

  res.json({
    input: { stream, minMarks, maxMarks },
    count: courses.length,
    courses
  });
});




// server
//api Route *************************************************

main().then(()=>{
    console.log("DB connected");
app.listen(3000, () => {
  console.log(`listening at port ${process.env.PORT}`);
});
})

