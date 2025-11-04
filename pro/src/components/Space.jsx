import React, { useState } from 'react'
import './Space.css'
import './Navbarr.jsx'
import Navbarr from './Navbarr.jsx'


function Space() {
  const [like,setlike]=useState(0)
  const [liked,setLiked]=useState(false)
 
  const inc=()=>{
  if(liked){
    setLiked(false)
    setlike(like-1)
  }else{
    setLiked(true)
    setlike(like+1)
  }
  }
  return (
  <div className='space d-flex'>
    <div>
      <div>
      <h2 className='hea'><i>𝓘𝓷𝓼𝓽𝓪𝓰𝓻𝓪𝓶</i></h2>
    
      </div>
    <div className='con d-flex gap-3'>
      
      <div className='text-center'>
      <img src="/duee.jpg" alt="not woko" className='cir border'/>
      <p className='ff text-light'>_sanjuoo</p>
      </div>

       <div className='text-center'>
       <img src="/onee.jpg" alt="not woko" className='cir border'/>
      <p className='ff text-light'>Thoma..</p>
      </div>

      <div className='text-center'>
       <img src="/thrid.jpg" alt="not woko" className='cir border'/>
      <p className='ff text-light'>verapaa</p>
      </div>

       <div className='text-center'>
     <img src="/four.jpg" alt="not woko" className='cir border '/>
      <p className='ff text-light'>s_N_a_NN</p>
      </div>

      <div className='text-center'>
     <img src="/five.jpg" alt="not woko" className='cir border'/>
      <p className='ff text-light'>George</p>
      </div>

     <div className='text-center'>
    <img src="/six.jpg" alt="not woko" className='cir border'/>
      <p className='ff text-light'>sugu</p>
      </div>
    </div>
    
  <div className='second justify-content-center'>

    {/* one   */}


  <div class="card" style={{borderColor:"black"}}>
  <div class="card-header d-flex gap-2 ps-0 pb-0" style={{backgroundColor:"black"}}>

       <div className='d-flex gap-2'>
       <img src="/nat2.jpg" alt="not woko" className='c border'/>
       <h4 className='text-light d-grid gap-1' style={{fontSize:'12px'}}>naturemedia<br /><small  style={{fontSize:'10px', marginTop:'0px', paddingTop:'0px'}}>Athirappilly</small></h4>
    </div>
    <div className='ms-auto '>
    <i class="bi bi-three-dots text-light"></i>
    </div>
  </div>
  <div class="card-body p-0">
    <img src="/nat1.jpg" alt="not" width='100%' height='auto'/>
  </div>
  <div class="card-footer text-muted fuo">
    <div className='text-light d-flex gap-4 fs-3'>
      <button className='icoo' onClick={inc}><i className={liked ? "bi bi-heart-fill":"bi bi-heart"} style={{ color: liked ? "red": "white" }}></i></button><h6 className='pt-2 m-0'>{like}</h6>
    <i class="bi bi-chat"></i>
    <i class="bi bi-send"></i>
    </div>
   </div>
   
</div>

{/* two */}


<div class="card" style={{borderColor:"black"}}>
  <div class="card-header  d-flex gap-2 ps-0 pb-0" style={{backgroundColor:"black"}}>

       <div className='d-flex gap-2'>
       <img src="/nat1.jpg" alt="not woko" className='c border'/>
       <h4 className='text-light d-grid gap-1' style={{fontSize:'12px'}}>naturemedia<br /><small  style={{fontSize:'10px', marginTop:'0px', paddingTop:'0px'}}>Athirappilly</small></h4>
    </div>
    <div className='ms-auto '>
    <i class="bi bi-three-dots text-light icon "></i>
    </div>
  </div>
  <div class="card-body p-0">
    <img src="/nat2.jpg" alt="not" width='100%' height='auto'/>
  </div>
  <div class="card-footer text-muted fuo" >
    <div className='text-light d-flex gap-4 fs-3'>
    <button className='icoo' onClick={inc}><i className={liked ? "bi bi-heart-fill":"bi bi-heart"} style={{ color: liked ? "red": "white" }}></i></button><h6 className='pt-2 m-0'>{like}</h6>
    <i class="bi bi-chat"></i>
    <i class="bi bi-send"></i> <br />
    
    </div>
  </div>
  </div>

  </div>
  </div>
  <div className='chat'>

<div class="foo  d-flex gap-2 ps-0 pb-0" style={{backgroundColor:"black", color:"lightgrey"}}>
       <div className='' >
      <h3 style={{fontSize:"12px"}}>Suggested for you</h3>
    </div>
     <div className='seee'>
   <h6 style={{fontSize:"12px"}}>See all</h6>
    </div>
    </div>

    {/* <div className='d-flex'>
       <img src="/nat1.jpg" alt="not woko" className='c border'/>
       <h6>hestinnnnn </h6>
       <div className='flex-wrap'>
    <br /><p style={{fontSize:'10px', marginTop:'0px', paddingTop:'0px'}}>followed by shyamm</p>
       </div>

    </div> */}
 <div class="card-header  d-flex gap-2 ps-0 pb-0" style={{backgroundColor:"black"}}>
       <div className='d-flex gap-2'>
       <img src="/four.jpg" alt="not woko" className='cc'/>
       <h4 className='text-light d-grid gap-1' style={{fontSize:'12px'}}>hestiinn<br /><small  className='flow' style={{fontSize:'7px', marginTop:'0px', paddingTop:'0px'}}>followed byyy </small></h4>
    </div>
     <div className='seee'>
   <h6 className='ses text-primary'>follow</h6>
    </div>
    </div>

    <div class="card-header  d-flex gap-2 ps-0 pb-0" style={{backgroundColor:"black"}}>
       <div className='d-flex gap-2'>
       <img src="/five.jpg" alt="not woko" className='cc'/>
       <h4 className='text-light d-grid gap-1' style={{fontSize:'12px'}}>kuttuos<br /><small className='flow'  style={{fontSize:'7px', marginTop:'0px', paddingTop:'0px'}}>followed byyy </small></h4>
    </div>
     <div className='seee'>
   <h6 className='ses text-primary'>follow</h6>
    </div>
    </div>

    <div class="card-header  d-flex gap-2 ps-0 pb-0" style={{backgroundColor:"black"}}>
       <div className='d-flex gap-2'>
       <img src="/onee.jpg" alt="not woko" className='cc'/>
       <h4 className='text-light d-grid gap-1' style={{fontSize:'12px'}}>veerann<br /><small className='flow'  style={{fontSize:'7px', marginTop:'0px', paddingTop:'0px'}}>followed byyy </small></h4>
    </div>
     <div className='seee'>
   <h6 className='ses text-primary'>follow</h6>
    </div>
    </div>


    <div class="card-header  d-flex gap-2 ps-0 pb-0" style={{backgroundColor:"black"}}>
       <div className='d-flex gap-2'>
       <img src="/thrid.jpg" alt="not woko" className='cc'/>
       <h4 className='text-light d-grid gap-1' style={{fontSize:'12px'}}>babueta<br /><small className='flow'  style={{fontSize:'7px', marginTop:'0px', paddingTop:'0px'}}>followed byyy </small></h4>
    </div>
     <div className='seee'>
   <h6 className='ses text-primary'>follow</h6>
    </div>
    </div>

    <div class="card-header  d-flex gap-2 ps-0 pb-0" style={{backgroundColor:"black"}}>
       <div className='d-flex gap-2'>
       <img src="/six.jpg" alt="not woko" className='cc'/>
       <h4 className='text-light d-grid gap-1' style={{fontSize:'12px'}}>rajubai<br /><small className='flow'  style={{fontSize:'7px', marginTop:'0px', paddingTop:'0px'}}>followed byyy </small></h4>
    </div>
     <div className='seee'>
   <h6 className='ses text-primary'>follow</h6>
    </div>
    </div>

<div className='mt-4'><h6 className='fl'>© 2025 Instagram from Meta</h6></div>
   

  </div>
</div>
    
  )
}

export default Space
