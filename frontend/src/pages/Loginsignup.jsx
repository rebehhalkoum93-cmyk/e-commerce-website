// src/pages/Loginsignup.jsx
import React, { useState } from 'react';
import '../pages/CSS/loginsignup.css';

const Loginsignup = () => {
  const [state, setState] = useState("login");
  const [formData,setFormData]= useState({
    username:"",
    password:"",
    email:""
  })
  const changehundler=(e)=>{
    setFormData({...formData,[e.target.name]:e.target.value})

  }
const login = async()=>{
console.log("login execute",formData)
  let responseData;
  await fetch('http://localhost:4000/login',{
    method:'POST',
   headers: {
  "Accept": "application/json",
  "Content-Type": "application/json"
},

    body:JSON.stringify(formData),
  }).then((response)=>response.json()).then((data)=>responseData=data)
if(responseData.success){
  localStorage.setItem('auth-token',responseData.token);
  window.location.replace("/")
}else{
  alert(responseData.errors)
}



}
const signup = async()=>{
  console.log("signup execute",formData)
  let responseData;
  await fetch('http://localhost:4000/signup',{
    method:'POST',
   headers: {
  "Accept": "application/json",
  "Content-Type": "application/json"
},

    body:JSON.stringify(formData),
  }).then((response)=>response.json()).then((data)=>responseData=data)
if(responseData.success){
  localStorage.setItem('auth-token',responseData.token);
  window.location.replace("/")
}else{
  alert(responseData.errors)
}
}
  return (
    <div className='loginsignup'>
      <div className="loginsignup-container">
        <h1>{state}</h1>
        <div className="loginssignup-fields">
         {state==="sign up"?<input name="username" value={formData.username} onChange={changehundler} type="text" placeholder='Your Name' />:<></>} 
          <input  name="email" value={formData.email} onChange={changehundler} type="email" placeholder='Email' />
          <input  name="password" value={formData.password} onChange={changehundler} type="password" placeholder='Password' />
        </div>
        <button onClick={()=>{state==="login"?login():signup()}}>Continue</button>
        {state==="sign up"? <p className="loginssignup-login">
          Already have an account? <span onClick={() =>setState("login")}>Login here</span>
        </p>
:
        <p className="loginssignup-login">
          create account? <span onClick={() =>setState("sign up")}>click here</span>
        </p>}
        <div className="loginsignup-agree">
          <input type="checkbox" />
          <p>Agree to terms</p>
        </div>
      </div>
    </div>
  );
};

export default Loginsignup;
