import React from 'react'
import { useNavigate } from 'react-router-dom';


function Universe(){
    const navigate=useNavigate();
    return (
        <div className='container'>
            <div className='row text-center mt-5 p-5'>
                <h1>The Zerodha Universe</h1>
                <p className='mt-3'>Extend your trading and investment experience 
                even further with our partner platforms</p>
                <div className='row'>
                <div className='col-4 p-3 mt-5'>
                    <img src='images/smallcaseLogo.png' style={{width:"60%"}}/>
                    <p className='text-muted text-small'>Thematic investment platform</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src='images/streakLogo.png' style={{width:"60%"}}/>
                    <p className='text-muted text-small'>Algo & stategy platform</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src='images/sensibullLogo.svg' style={{width:"60%"}}/>
                    <p className='text-muted text-small'>Options trading platform</p>
                </div>
                </div>
                <div className='row'>
                <div className='col-4 p-3 mt-5'>
                    <img src='images/zerodhaFundhouse.png' style={{width:"60%"}}/>
                    <p className='text-muted text-small'>Asset management</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src='images/goldenpiLogo.png' style={{width:"60%"}}/>
                    <p className='text-muted text-small'>Bonds trading platform</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src='images/dittoLogo.png' style={{width:"60%"}}/>
                    <p className='text-muted text-small'>Insurance</p>
                </div>
                </div>
                <button className='p-2 btn btn-primary fs-5 mb-5 mt-5' onClick={()=>navigate('/signup')} style={{width:"20%", margin:"0 auto"}}>Sign up Now</button>
            </div>
        </div>
    );
}

export default Universe;