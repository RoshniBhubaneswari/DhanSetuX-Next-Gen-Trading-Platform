import React from 'react';

function LeftSection({imageURL, productName, productDescription, tryDemo, learnMore, googlePlay, appStore,}) {
    return(
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6'>
                    <img src={imageURL} />
                </div>
                <div className='col-6 p-5 mt-5'>
                    <h1 className='mb-3'>{productName}</h1>
                    <p style={{textAlign:"left"}}>{productDescription}</p>
                    <div>
                    <a href={tryDemo} className='text-decoration-none'>Try Demo <i className="fas fa-arrow-right" aria-hidden="true"></i></a>
                    <a href={learnMore} style={{ marginLeft: '50px' }} className='text-decoration-none'>Learn More <i className="fas fa-arrow-right" aria-hidden="true"></i></a>
                    </div>
                    <div className='mt-3'>
                    <a href={googlePlay}><img src='images/googlePlayBadge.svg'/></a>
                    <a href={appStore} style={{ marginLeft: '50px' }}><img src='images/appstoreBadge.svg'/></a>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default LeftSection;