import React from 'react';

import '../css/adcloud.css';

const AdCloud: React.FC = () => {

    // console.log("AdCloud 렌더링됨");
    return (
        <div className="adcloud-section-container">
            <div className="adcloud-content">
                <h2>☕ Support Our Tools</h2>
                <p style={{ paddingTop: "30px", paddingBottom: "30px" }}>Help us maintain free tools and improve features for everyone</p>
                <a 
                    href="https://ko-fi.com/opentofu" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="adcloud-button"
                >
                    Donation
                </a>
            </div>
        </div>
    )
}

export default AdCloud;
