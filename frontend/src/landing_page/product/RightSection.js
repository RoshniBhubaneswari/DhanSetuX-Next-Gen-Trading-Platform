import React from 'react'

function RightSection({imageURL, productName, productDescription, learnMore,}) {
    return(
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6 p-5 mt-5'>
                    <h1 className='mb-3'>{productName}</h1>
                    <p style={{textAlign:"left"}}>{productDescription}</p>
                    <div>
                    <a href={learnMore} className='text-decoration-none'>Learn More <i className="fas fa-arrow-right" aria-hidden="true"></i></a>
                    </div>
                </div>
                <div className='col-6 p-5 mb-5'>
                    <img src={imageURL} />
                </div>
            </div>
        </div>
    );
}
export default RightSection;