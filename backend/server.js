import express from 'express'
const app = express()
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const PORT = process.env.PORT || 3000;
const DB_URI = process.env.MONGO_URI;
try {
  await mongoose.connect(DB_URI);
  console.log(" Connected to MongoDB");

  app.listen(PORT, () => {
    console.log(` Server running on http://localhost:${PORT}`);
  });
} catch (error) {
  console.error(" Failed to connect to MongoDB", error);
}


app.get('/', (req, res) => {
  res.send('Hello World!')
})


