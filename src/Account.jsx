import React, { useState } from 'react'

const Account = () => {
    let [user,setuser]=useState(
        {
            email:"",
            password:""
        }
    )
    let {email,password}=user;
    let input=(e)=>
    {
        let {name,value}=e.target
        setuser({...user,[name]:value})
    }
    let onsubmit=(e)=>
    {
        e.preventDefault();
        console.log(user);
        
    }
  return (
   <div className='Acn'>
    <div>
        <p className='stp'>Signin to your PopX Account</p>
    </div> 
    <form action="" className='acpn' onSubmit={onsubmit}>
    <div className='jinp'>
          <fieldset className='fset'>
            <legend>Email Address</legend>
             <input type="email" className="inp" name='email' value={email} onChange={input} />
          </fieldset>
           
        </div>

        <div className='jinp'>
          <fieldset className='fset'>
            <legend>Password</legend>
             <input type="password" className="inp" name='password' value={password} onChange={input} />
          </fieldset>
           
        </div>

        <div><button id="submit">Login</button></div>

  </form>

   </div>
  )
}

export default Account