import React, { useState } from 'react'

const User = () => {

  let [form,setform]=useState(
    {
      fullname:"",
      phno:"",
      email:"",
      password:"",
      companyname:"",
      agency:"",
    }
  );
  let {fullname,phno,email,password,companyname,agency}=form;
  let handleinput=(e)=>
  {
    // console.log(e);
    let {name,value}=e.target
    setform({...form,[name]:value})
  }
 
  
  let Submit=(event)=>
  {
    event.preventDefault();
    console.log(form);
    
  }
  return (
    <section className='umain'>
         <div className="cyp">
        <p >Create Your PopX Account</p>
        </div>
        <form action="" className='form' onSubmit={Submit}>

        <div className='jinp'>
          <fieldset className='fset'>
            <legend>Full Name</legend>
             <input type="text"  className="inp" name='fullname' value={fullname} onChange={handleinput} required />
          </fieldset>
           
        </div>

      <div className='jinp'>
          <fieldset className='fset'>
            <legend>Phone Number</legend>
             <input type="number" className="inp" name='phno' value={phno} onChange={handleinput} />
          </fieldset>
           
        </div>

        <div className='jinp'>
          <fieldset className='fset'>
            <legend>Email Address</legend>
             <input type="email" className="inp" name='email' value={email} onChange={handleinput}/>
          </fieldset>
           
        </div>

        <div className='jinp'>
          <fieldset className='fset'>
            <legend>Password</legend>
             <input type="password" className="inp" name='password' value={password} onChange={handleinput}/>
          </fieldset>
           
        </div>

        <div className='jinp'>
          <fieldset className='fset'>
            <legend>Company Name</legend>
             <input type="text"  className="inp" name='companyname' value={companyname} onChange={handleinput}/>
          </fieldset>
           
        </div>
          

       <div   id="" className='agncy' value={agency} onChange={handleinput}>
      <label id="gr">Are You Agency?</label>
       <input type="radio"  name="agency"  className="yn" value="Yes"/>Yes
       <input type="radio"  name="agency"  className="yn" value="No"/>No 
          
     </div>
      
       <div>
       
          <button id="login">Create Account</button>
          </div>
       
        </form>
    </section>
  )
}

export default User