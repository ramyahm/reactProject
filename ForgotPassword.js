import { useState } from "react";

function ForgotPassword({setPage})
{
    const[email,setEmail]=useState("");

    const handleReset=()=>{
        const user=JSON.parse(localStorage.getItem("student"));

        if(user && user.email===email){
            alert("Reset link set to your email");
            setPage("login");
            
        }else{
            alert("Email not Found");
        }
    }
    return(
        <div className="form-container">
            <h2>Reset Password</h2>
            <input type="email" placeholder="enter email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <button onClick={handleReset}>Reset</button>
        </div>
    );
}
export default ForgotPassword;