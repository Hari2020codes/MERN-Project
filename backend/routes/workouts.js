const express = require('express')

//  import controller file
const {myController, createWorkout,getWorkouts,getWorkout}= require("../controllers/workoutcontroller")

const router=express.Router()

router.get('/',(req,res)=>{
    res.send('hello')
})

router.get('/control', myController)
router.post('/', createWorkout)

//get data from mongo workoutcontrollers
router.get("/getworkout", getWorkouts)
router.get("/:id", getWorkout)

////todo work




module.exports=router