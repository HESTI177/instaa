import React from 'react'
import './Navbarr.css'
import { Link, Outlet } from 'react-router-dom'

function Navbarr() {
  return (
<div>
<div className="su text-light p-1 pt-4 pb-5 ps-1 pe-1">

     {/* <i className="bi bi-instagram fs-4 ms-3 d-none d-sm-block"></i><br /><br /> */}
      {/* <p className='inin ps-4 pb-2 pt-1 fw-bold'><i style={{fontFamily: '"Billabong", "Pacifico", cursive', fontSize:'20px', fontWeight:"bolder"}} >Instagram</i></p> */}
     <h2 className='fancy mb-4' style={{color:"white"}}>𝓘𝓷𝓼𝓽𝓪𝓰𝓻𝓪𝓶</h2>


     <div className='myyy su2 d-grid d-row gap-3 ms-1'>
      <Link to="/space" className='profi text-decoration-none'>
    <i class="su3 bi bi-house-door d-flex ps-0 ps-lg-3 pb-0 pb-lg-0"><h6 className='ps-3 me-5 fw-normal'>Home</h6></i>
     </Link>
     <Link to="" className='profi text-decoration-none'>
     <i className="su3 bi bi-search d-flex ps-0 ps-lg-3 pb-0 pb-lg-0"><h6 className='ps-3 me-5 fw-normal'>Search</h6></i>
     </Link>
     <Link to="" className='profi text-decoration-none'>
     <i className="su3 bi bi-nut d-flex ps-0 ps-lg-3 pb-0 pb-lg-0"><h6 className='ps-3 me-5 fw-normal'>Explore</h6></i>
     </Link>
     <Link to="" className='profi text-decoration-none'>
     <i className="su3 bi bi-camera-reels d-flex ps-0 ps-lg-3 pb-0 pb-lg-0"><h6 className='ps-3 me-5 fw-normal'>Reels</h6></i>
     </Link>
     <Link to="" className='profi text-decoration-none'>
     <i className="su3 bi bi-chat-text d-flex ps-0 ps-lg-3 pb-0 pb-lg-0"><h6 className='ps-3 me-5 fw-normal'>Message</h6></i>
     </Link>
     <div className='extra'>
      <Link to="" className='profi text-decoration-none'>
     <i class="su3 bi bi-heart d-flex ps-0 ps-lg-3 mb-3 pb-0 pb-lg-0"><h6 className='ps-3 me-5 fw-normal'>Notifications</h6></i>
      </Link>
      <Link to="" className='profi text-decoration-none'>
     <i class=" su3 bi bi-plus-square d-flex ps-0 ps-lg-3 mb-3 pb-0 pb-lg-0"><h6 className='ps-3 me-5 fw-normal'>Create</h6></i>
     </Link>
     <Link to="" className='profi text-decoration-none'>
     <i class="su3 bi bi-grid d-flex ps-0 ps-lg-3 mb-0 pb-0 pb-lg-0"><h6 className='ps-3 me-5 fw-normal'>Dashboard</h6></i>
     </Link>
     </div>
      <Link to="/profile" className='profi text-decoration-none'>
     <i class=" su3 bi bi-person-circle d-flex ps-0 ps-lg-3 pb-0 pb-lg-0"><h6 className='ps-3 me-5 fw-normal'>Profile</h6></i>
     </Link>
     </div> 
</div>
<div className="flex-grow-1 p-3 bg-dark text-light">
  <Outlet />
</div>
</div>
    

  )
}

export default Navbarr
