import React, { useState } from 'react'
import '../StyleSheet/Login.css'
import assets from '../assets/assets'
const Login = () => {
    const [currtState,setCurrtState] = useState("Sign Up")
  return (
    <>
        <div className='login'>
            <img src={assets.logo_big} alt="logo" className="logo" />
            <form  className="login_form">
                    <h2>{currtState}</h2>
                {currtState === "Sign Up"?<input type="text" placeholder='User Name' className="form_input" />:null }
                <input type="emal" placeholder='email' className="form_input"  required/>
                <input type="password" placeholder='password' className="form_input" required />
                <button type='submit'>{currtState ==="Sign Up"?"Create Account":"Login now"}</button>
                <div className="login_trm">
                    <input type="checkbox" />
                    <p>Agree to the trem to use & privacy policy</p>
                </div>
                <div className="login_forget">
                    {currtState === "Sign Up"
                    ? <p className='login_toggle'>Already have an account <span onClick={()=>setCurrtState("Login")}>Login Here</span></p>
                    :<p className='login_toggle'>Create an account <span onClick={()=>setCurrtState("Sign Up")}>click Here</span></p>
                }
                  
                   
                </div>
            </form>
        </div>
    </>
    
  )
}

export default Login