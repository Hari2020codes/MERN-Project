import React from 'react'
import axios from 'axios';
import { useState } from 'react'


export default function Componentsend() {


const [title,setTitle]=useState('');
const [reps,setReps]=useState('');
const [load,setLoad]=useState('');

const senddata=async (e)=>{
    e.preventDefault();
    try{
        const response=await axios.post('http://localhost:3001/routes',
            {
                title,
                reps,
                load
            }
            ) ;
           console.log(response.data);


    }
    catch(error){

        console.error(error);
    }
}



  return (
    <div>
        <h1>ADD STUDENT DATA</h1>
      <form onSubmit={senddata}> 
        <label>Enter name</label><br></br>
        <input type="text" name="title" placeholder='enter name' 
         onChange={(e)=>setTitle(e.target.value)}/><br></br>

        <label>Enter reps</label><br></br>
        <input type="text" name="reps" placeholder='enter reps'
        onChange={(e)=>setReps(e.target.value)}/><br></br>

        <label>Enter load</label><br></br>
        <input type="text" name="load" placeholder='enter load'
        onChange={(e)=>setLoad(e.target.value)}/><br></br>

        <button type="submit">SUBMIT</button>
        


      </form>
    </div>
  )
}
