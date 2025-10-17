import React from 'react'

import { NavLink } from 'react-router-dom';

const Homepage = () => {
  return (
   <section className='section'>
    <div className="main">Welcome To Popx</div>
    <div className='butog'>
   <NavLink to={'/user'}><button className="but"  >Create Account</button></NavLink>
     <NavLink to={'/account'}><button className="but">Already Registered?Login</button></NavLink>
    </div>
   </section>
  )
}

export default Homepage