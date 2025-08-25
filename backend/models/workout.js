
const mongoose=require('mongoose')
// schema import
const Schema=mongoose.Schema

// schema create
const workoutSchema= new Schema({
    title:{
        type:String,
        required:true
    },
    reps:{
          type:Number,
          required:true
    },
    load:{
        type:Number,
        required:true
    }
},{timestamps:true})
//export model
module.exports=mongoose.model('Workout',workoutSchema,)