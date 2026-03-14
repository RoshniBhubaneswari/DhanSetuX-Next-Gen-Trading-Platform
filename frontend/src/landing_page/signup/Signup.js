import React, {useContext, useState} from 'react';
import axios from 'axios';
import {toast} from 'react-toastify';
import {useNavigate} from 'react-router-dom';
import { AppContext } from '../../context/AppContext';

function SignUp(){
  
  const {backendUrl, setIsLoggedin}=useContext(AppContext)

  const navigate =useNavigate()
  const[state,setState]=useState('Sign Up')
  const[name,setName]=useState('')
  const[email,setEmail]=useState('')
  const[password,setPassword]=useState('')

  const onSubmitHandler=async(e)=>{
    try{
      e.preventDefault();

      axios.defaults.withCredentials=true
      console.log("Backend url=",backendUrl)


      if(state==='Sign Up'){
        const {data}=await axios.post(backendUrl+ '/api/auth/register', {name,email,password})
        if(data.success){
          setIsLoggedin(true)
          navigate('http://localhost:3001')
        }else{
          toast.error(data.message)
        }
      }
      else{
        const {data}=await axios.post(backendUrl+ '/api/auth/login', {email,password})

        if(data.success){
          setIsLoggedin(true)
          navigate('http://localhost:3001')
        }else{
          toast.error(data.message)
        }
      }
    }
    catch (error) {
      console.error('Signup/Login error:', error);
      if (error.response) {
        toast.error(error.response.data?.message || `Request failed: ${error.response.status}`)
      } else {
        toast.error(error.message || 'Network error')
      }
    }
  }

    return (
      <div className="container mt-5">
        <div className="row mb-5 text-center">
          <h1 className="mb-4">Open a free demat and trading account online</h1>
          <p className="fs-5">
            Start investing brokerage free and join a community of 1.6+ crore
            investors and traders
          </p>
        </div>
        <div className="row mt-5 mb-5">
          <div className="col-1"></div>
          <div className="col-5">
            <img
              src="images/signup.svg"
              alt="Signup"
              className="mb-5 m-auto"
              style={{ width: "110%" }}
            />
          </div>
          <div className="col-1"></div>
          <div className="col-4">
            <h2 className="mb-5">
              {state === "Sign Up" ? "SignUp" : "Login to your account"}
            </h2>
            <form className="row" onSubmit={onSubmitHandler}>
              {state === "Sign Up" && (
                <div className="row mb-3">
                  <label htmlFor="inputEmail4" className="form-label">
                    FullName
                  </label>
                  <input onChange={e=> setName(e.target.value)} value={name} type="text" className="form-control" id="inputName" />
                </div>
              )}

              <div className="row mb-3">
                <label htmlFor="inputEmail4" className="form-label">
                  Email
                </label>
                <input onChange={e=> setEmail(e.target.value)} value={email} type="email" className="form-control" id="inputEmail4" />
              </div>
              <div className="row mb-4">
                <label htmlFor="inputPassword4" className="form-label">
                  Password
                </label>
                <input
                  onChange={e=> setPassword(e.target.value)} value={password}
                  type="password"
                  className="form-control"
                  id="inputPassword4"
                />
              </div>

              {state === "Sign Up" ? (
                <p>
                  Already have an account?{""}{" "}
                  <span
                    onClick={() => setState("Login")}
                    style={{ textDecoration: "none",
                          cursor:'Pointer',
                          color:'blue' }}
                  >
                    Login
                  </span>
                </p>
              ) : (
                <p>
                  Don't have an account{" "}
                  <span
                    onClick={() => setState("Sign Up")}
                    style={{
                      textDecoration: "none",
                      cursor:'Pointer',
                      color:'blue'
                    }}
                  >
                    Signup
                  </span>
                </p>
              )}

              {state === "Login" && <p onClick={()=>navigate('/resetpassword')} className="mt-4" style={{cursor:'Pointer',color:'blue'}}>Forgot Password?</p>}
              <button className="btn btn-primary" type="submit">
                {state}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
}

export default SignUp;