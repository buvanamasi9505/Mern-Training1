const express = require('express')
const app = express()
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
// middleware
app.use(express.json());

//import mongoose from 'mongoose'; 
mongoose.connect(process.env.MONGO_URL)
.then(()=>{console.log("mongoose connected successfully")})
.catch((err)=>{console.log(err)})
//routes
app.use('/auth',require('./routes/authRoutes'));
app.use('/task',require('./routes/taskRoute'));

// request response : parameter type
app.get('/api',(req,res) => {
   res.send('Hi from express');
})
app.post('/api',(req,res)=>{
  const temp = req.body;
  res.send(temp);
})
app.listen(4000,()=>{
  console.log('Server is running on port 4000');
})
















