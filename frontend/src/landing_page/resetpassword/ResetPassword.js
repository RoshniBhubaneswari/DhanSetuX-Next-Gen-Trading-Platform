import React from 'react'
import {Link} from "react-router-dom";

function ResetPassword(){
    return(
        <div className='container mt-5 mb-5' style={{backgroundColor:"rgb(230,248,255)", padding:"5px"}}>
            <h2 className='text-center mb-4'>Reset Password</h2>
            <div className='row p-5'>
                <div className='col-4'></div>
                <div className='col-4'>
                     <form className="row">
                          <div className="row mb-3">
                            <label htmlFor="inputEmail4" className="form-label">
                              Email
                            </label>
                            <input type="email" className="form-control" id="inputEmail4" />
                          </div>
                          <div className="row mb-3">
                            <label htmlFor="inputOtp4" className="form-label">
                              OTP
                            </label>
                            <input
                              type="otp"
                              className="form-control"
                              id="inputOtp4"
                            />
                           </div>
                           <p>Send Verification OTP to the mail <Link to='*' style={{textDecoration:"none"}}>Send OTP</Link></p>
                           <button className="btn btn-primary mt-5" type="submit">Verify Account</button>
                        </form>
                </div>
                <div className='col-4'></div>
            </div>
        </div>
    );
}

export default ResetPassword;