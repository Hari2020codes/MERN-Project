//import cors
const cors=require('cors');

//.env import
require('dotenv').config();
const env=process.env;
//mongoose import
const mongoose=require('mongoose')

//getting port from env ,initialize dot env port,// port=3001
const port=env.PORT

//initialize express
const express = require('express')


const routes=require('./routes/workouts.js')

//////////////todo works
// const routes2=require('./routes/todowork.js')


const app=express()
////////////////////////////////////////corse
app.use(cors());
// json middleware prints json format
app.use(express.json());

////////////////////////////////routes
app.use('/routes',routes)

//////todowork
// app.use('/toroute',routes2)


//mongodb connect

mongoose.connect('mongodb://localhost:27017/merndb2')
.then(()=>{
    console.log("connected to mongodb")
})
.catch((err)=>console.log(err));


const todoRoutes = require('./routes/todo.js');
app.use('/api/todos', todoRoutes);

app.listen(port,()=>{console.log('connected',port)})


