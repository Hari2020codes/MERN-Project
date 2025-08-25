
import React from 'react';
import axios from 'axios';
import { useState } from 'react';
import { useEffect } from 'react';



export default function ComponentTable() {
const [data,setData]=useState([])

useEffect(() => {
    const fetchData = async() =>{
        try{
            const{data:response}=await axios.get('http://localhost:3001/routes/getworkout');
            setData(response);
        }
        catch(error){
            console.error(error.message);
        }
        }
    
    fetchData();
},[]);

  return (
   
    <div className='main' >
       
      <table
        className="custom-table"
        border="1px"
      >
        <thead>
          <tr>
            <th >title</th>
            <th >reps</th>
            <th >load</th>
          </tr>
        </thead>
        <tbody>
            {data.map((r,i)=>(
            
          <tr key={i}>
            <td>{r.title}</td>
            <td>{r.reps}</td>
            <td>{r.load}</td>
          </tr>
))}
        </tbody>
      </table>

    
    </div>
 
  );
}
