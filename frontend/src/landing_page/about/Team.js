import React from 'react';

function Team() {
    return (
      <div className="container">
        <div className="row p-3 mt-5 mb-5 border-top">
          <h2 className="text-center">People</h2>
        </div>
        <div className="row p-3">
          <div className="col-6 text-center">
            <img
              src="images/nithinKamath.jpg"
              alt="Nitin Kamath"
              style={{ borderRadius: "100%", width: "65%" }}
            ></img>
            <h4 className="mt-5">Nithin Kamath</h4>
            <h6>Founder, CEO</h6>
          </div>
          <div className="col-6" style={{lineHeight:"1.9",fontSize:"1.1em",textAlign:"justify"}}>
            <p>
              Nithin bootstrapped and founded Zerodha in 2010 to overcome the
              hurdles he faced during his decade long stint as a trader. Today,
              Zerodha has changed the landscape of the Indian broking industry.
            </p>
            <p>
              He is a member of the SEBI Secondary Market Advisory Committee
              (SMAC) and the Market Data Advisory Committee (MDAC).
            </p>
            <p>Playing basketball is his zen.</p> 
            <p><a href="" className='text-decoration-none'>Connect on Homepage</a> / <a href="" className='text-decoration-none'>TradingQnA</a> / <a href="" className='text-decoration-none'>Twitter</a></p>
          </div>
        </div>
      </div>
    );
}
export default Team;