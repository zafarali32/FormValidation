import React, { useState } from "react";
import './form.css'

function Form() {
    const [name , setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmpass, setConfirmPass] = useState("")

    const handleSubmit = (e)=>{
        e.preventDefault()
        console.log(name);
        console.log(email);
        console.log(password);
        console.log(confirmpass);
        if(name && email && password && confirmpass){
             if (confirmpass===password) {

             alert("Sign up Successfully")
        }
        else{
            alert("Error: your password & confirmed must be same")
        }
            
        }
        else{
           alert("All feilds are required") 
        }
           
    }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="container">
            <h3>My Sign Up Page</h3>
            <div>
                <p>Name</p>
                <input type="text" placeholder="Enter your Name" required value={name} onChange={(e)=>setName(e.target.value)} />
                <p className={name? 'data': 'noData'}>{name ? "" : "Name is Required"}</p>
            </div>
            <div>
                <p>Email</p>
                <input type="email" placeholder="Enter your Email" required value={email} onChange={(e)=>setEmail(e.target.value)} />
                <p className={email? 'data': 'noData'}>{email ? "" : "Email is Required"}</p>
            </div>
            <div>
                <p>Password</p>
                <input type="password" placeholder="Enter your Password" min={3} max={10} required value={password} onChange={(e)=>setPassword(e.target.value)} />
                <p className={password? 'data': 'noData'}>{password ? "" : "Password is Required"}</p>
            </div>
            <div>
                <p>Confirm Password</p>
                <input type="password" required  placeholder="Enter your Password" onChange={(e)=>setConfirmPass(e.target.value)}/>
                <p className={confirmpass? 'data': 'noData'}>{confirmpass ? "" : "Confirm password is Required"}</p>
            </div>
            <button type="submit">Sign Up</button> 
            
        </div>

      </form>
    </>
  );
}

export default Form;
