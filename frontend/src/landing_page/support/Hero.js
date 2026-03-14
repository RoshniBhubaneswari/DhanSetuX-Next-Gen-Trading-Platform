import React from 'react';

function Hero() {
    return (
        <section className="container-fluid" id="supportHero">
            <div className='p-5 mt-5' id="supportWrapper">
                <h4>Support Portal</h4>
                <a href="">Track Tickets</a>
            </div>
            <div className='row'>
                <div className='col-6 p-5'>
                    <h1 className='fs-3 mb-4'>Searh for an answer or browse help topics to create a ticket</h1>
                    <input className="fs-6 mt-4 mb-5" placeholder='Eg: how do I activate F&O, why is my order getting rejected..'/>
                    <br/>
                    <a href="">Track account Opening</a>
                    <a href="">Track segment activation</a>
                    <a href="">Intraday margins</a>
                    <a href="">Kite user manual</a>
                </div>
                <div className='col-6 p-5' style={{marginLeft:"0"}}>
                    <h1 className='fs-3 mb-4'>Featured</h1>
                    <ol>
                        <li className='mb-3'><a href="">Current Takeovers and Delisting- January 2024</a></li>
                        <li><a href="">Lattest Intraday leverages- MIS & CO</a></li>
                    </ol>
                </div>
            </div>
        </section>
    );
}
    
export default Hero;