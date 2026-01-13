import { useState } from "react";
function Register({setPage})
{

    const[name, setName]=useState("");
    const[email, setEmail]=useState("");
    const[password,setPassword]=useState("");

    const handleRegister=()=>{
        const student={name, email, password};
        localStorage.setItem("student", JSON.stringify(student));
        alert("Register Successful");
        setPage("login");
    }
    return(
        <div className="form-container">
            <h2>Student Registration</h2>

            <input type="text" placeholder="full name" value={name} onChange={(e)=>setName(e.target.value)}/>
            <input type="email" placeholder="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <input type="password" placeholder="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
    
            <button onClick={handleRegister}>Register</button>
        </div>
    );
}
export default Register;