
import { useState } from "react";
function Login({setPage,onLoginSuccess})
{

    const[email, setEmail]=useState(" ");
    const[password, setPassword]=useState("");

    const handleLogin=()=>{
        const user=JSON.parse(localStorage.getItem("student"));

        if(!user)
        {
            alert("No user fount please register!!");
            return;
        }
        if(user.email === email && user.password === password)
        {
            alert("login successful!!");
            onLoginSuccess();
        }else{
            alert("invalid email & password")
        }
    };
    return(
        <div className="form-container">
            <h2>Student Login</h2>
            <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
            <input type="password" placeholder="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <button onClick={handleLogin}>Login</button>

            <p onClick={()=>setPage("forgot")} className="link">Forgot Password</p>
            <p>new Student?{" "}
            <span onClick={()=>setPage("register")} className="link">Register</span>
            </p>
        </div>
    );
}
export default Login;