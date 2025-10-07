import React from 'react';

import '../css/adcloud.css';

const AdCloud: React.FC = () => {

    // console.log("AdCloud 렌더링됨");
    return (
        <div className="adcloud-section-container">
            <div className="adcloud-content">
                <h2>💸 Cloud Credits for Startups</h2>
                <p>Receive up to $100,000 in credits from AWS, GCP, and Azure</p>
                <button className="adcloud-button">Apply for Free</button>
            </div>
        </div>
    )
}

export default AdCloud;
