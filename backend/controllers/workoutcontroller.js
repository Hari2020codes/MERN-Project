//import model file
const Workout=require("../models/workout")
//import mongo
const mongoose=require('mongoose')


// create new work out
const createWorkout=async(req,res)=>{
    const {title,load,reps}=req.body
    try{
    const workout =await Workout.create({title,load,reps})
    res.status(200).json(workout)
    }
    catch(error){
             res.status(400).json({error:error.message})
    }
}

//gets data from mongo 
const getWorkouts=async(req,res)=>
{
    const workouts = await Workout.find({}).sort({createdAt:-1})
    res.status(200).json(workouts)
}

//get individual data
const getWorkout=async(req,res)=>{
    const {id}=req.params//gets individual object id
if(!mongoose.Types.ObjectId.isValid(id))
{
    return res.status(404).json({error:"no such workout"})
}
const workout = await Workout.findById(id)
if(!workout)
{
    return res.status(404).json({error:"workout not found"})
}
    res.status(200).json(workout)
}

////////////

const myController=(req,res)=>{
    res.send("hello from my controller")
}
// export specific functions
module.exports={createWorkout,myController,getWorkouts,getWorkout}