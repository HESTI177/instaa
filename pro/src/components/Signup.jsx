import React, { useState} from 'react'
import { useNavigate } from 'react-router-dom';
import './signup.css'
function Signup() {
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [pas,setPas]=useState("")
  const [us,setUs]=useState("")
  const nav=useNavigate();
  
  const handSign=(e)=>{
    e.preventDefault();

    const users=JSON.parse(localStorage.getItem("users")) ||[];
    
    if(users.find(users =>users.email === email)){
      alert("This Email Already Registered");

        setName("");
        setEmail("");
        setPas("");
        setUs("");
      return;
       
    }

    users.push({name,email,pas});
    
    localStorage.setItem("users",JSON.stringify(users));
    console.log(users);
    alert("signup success");
    nav("/space");

    setName("");
    setEmail("");
    setPas("");
    setUs("");
  }
  return (
    <div>
      <div>
      <form action="" onSubmit={handSign} className='signfoom'>
      <h2 className='fancy-font mb-4' style={{color:"white"}}>𝓘𝓷𝓼𝓽𝓪𝓰𝓻𝓪𝓶</h2>
      <p className='pp'>Sign up to see photos and videos from your friends.</p>
      <button type='button' id='bbuu'><i class="bi bi-facebook me-2"></i>Log in with Facebook</button><br />
      <p>OR</p>
      <input type="email" placeholder='Email or Mobile Number' value={email} onChange={(e)=>setEmail(e.target.value)} required/><br />
      <input type="password" placeholder='Password' value={pas} onChange={(e)=>setPas(e.target.value)} required/><br />
      <input type="text" placeholder='Full Name' value={name} onChange={(e)=>setName(e.target.value)} required/><br />
       <input type="text" placeholder='Username' value={us} onChange={(e)=>setUs(e.target.value)} required/><br />
       <p className='pp2'>People who use our service may have uploaded your contact information to Instagram. Learn more</p>
       <p className='pp2'>By signing up, you agree to our Terms, Privacy Policy and Cookies Policy.</p>
      <button type="submit" id='bbu' >Signup</button>
      </form>
      </div>
      
          
    <div className='footer d-flex flex-wrap gap-3' style={{marginTop:"550px"}}>
     
<p >Meta</p>
<p>About</p>
<p>Blog</p>
<p>Jobs</p>
<p>Help</p>
<p>API</p>
<p>Privacy</p>
<p>Terms</p>
<p>Locations</p>
<p className='mme'>Instagram Lite</p>
<p>Meta AI</p>
<p>Meta AI Articles</p>
<p>Threads</p>
<p className='mmee'>Contact Uploading & Non-Users</p>
<p>Meta Verified</p>
      <p className='en' >English</p>
      <p className='rig'>© 2025 Instagram from Meta</p>
    </div>


    </div>
  )
}

export default Signup
