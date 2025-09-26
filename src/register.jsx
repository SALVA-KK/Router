import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

export default function Register() {
    const[input,setInput]=useState('');
    const [error,setError] = useState('');

     const navigate = useNavigate();
    const handleRegister = ()=>{
        if(!input){
            setError("Please Enter Your Name")
        }else{
        navigate("/login")}
    }
  return (
    <div><h1>Register-Page</h1>
       
        <span>Name:</span><input type="text" placeholder='Enter Name' required value={input} onChange={(e)=>setInput(e.target.value)}/>
        {!input?<p>{error}</p> :''} <br/>
        <button onClick={handleRegister}>Register Here</button>
          
    </div>
  )
}
