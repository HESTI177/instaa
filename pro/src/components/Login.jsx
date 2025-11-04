import React, { useState} from 'react'
import './Login.css'
import { useNavigate,Link} from 'react-router-dom'
function Login() {
  const [logEmail,setlogEmail]=useState("")
  const [logPass,setlogPass]=useState("")
  const da=useNavigate();

  const hansub=(e)=>{
    e.preventDefault();

const users=JSON.parse(localStorage.getItem("users")) || [];

const valid=users.find((users)=>users.email === logEmail && users.pas === logPass);
if(valid){
  da("/space");
}else{
  alert("login falied");
}

setlogEmail("");
setlogPass("");
  }
  return (
    <div>
    <div className='logg'>

      <div className='imma'>
        <img src="/stock.jpg" alt="not" width="200px" height="400px" style={{borderRadius:"20px"}}/>
      </div>
      <div>
        <form onSubmit={hansub} className='foom'>
       {/* style={{fontFamily:"sans-serif", color:"white",fontWeight:"bolder"}}   */}
      <div className='llog' style={{textAlign:"center", marginLeft:"100px",marginTop:'20px'}}>
        <h2 className='fancy-font mb-4' style={{color:"white"}}>𝓘𝓷𝓼𝓽𝓪𝓰𝓻𝓪𝓶</h2>
        <div className=''>
        <input className='mb-2' type="text" placeholder='enter name or email' id='in1' autoComplete='off' value={logEmail} onChange={(e)=>setlogEmail(e.target.value)} required /><br />
        <input className="mb-2" type="password" placeholder='enter password' id='in1' autoComplete='new password' value={logPass} onChange={(e)=>setlogPass(e.target.value)} required /><br />
        </div>
        <button type="submit" id='bu'>Log in</button>

        <br /><br />
        <p style={{color:'white'}}>
          OR
        </p>
      
      <Link style={{textDecoration:"none", fontSize:"15px"}}><i class="bi bi-facebook me-2" ></i>Log in with Facebook</Link><br />
       <Link to="/pass" style={{textDecoration:'none'}}><p style={{color:'white', fontSize:"12px", marginTop:"10px"}}>forgotten your password?</p></Link>
      </div>
      <div className='' style={{border:"2px solid whiteblack"}}>
       <p className="ac" style={{color:"white", fontSize:"10px"}}>Don't have an account?<Link to="/sign" style={{textDecoration:"none"}}> Sign up</Link></p>
      </div>
      </form>
      </div>
    </div>
    
    <div className='footer  d-lg-flex flex-sm-none flex-lg-wrap gap-3'>
     
<p>Meta</p>
<p>About</p>
<p>Blog</p>
<p>Jobs</p>
<p>Help</p>
<p>API</p>
<p>Privacy</p>
<p>Terms</p>
<p>Locations</p>
<p>Instagram Lite</p>
<p>Meta AI</p>
<p>Meta AI Articles</p>
<p>Threads</p>
<p>Contact Uploading & Non-Users</p>
<p>Meta Verified</p>
      <p style={{marginLeft:"350px"}}>English</p>
      <p>© 2025 Instagram from Meta</p>
    </div>

    
    </div>
  )
}

export default Login
