import React from "react"
import { useNavigate } from "react-router-dom"
function Login(){
   const navigate = useNavigate();
   const handleLogin = ()=>{
    navigate("/home")
   }
    return(
        <div>
            <h1>Login Page</h1>
            <span>Login:</span><input type="text" placeholder="Enter your name" required/>
            <button onClick={handleLogin}>Login Here</button>
        </div>
    )
}
export default Login