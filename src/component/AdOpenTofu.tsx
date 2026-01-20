import React from 'react';

import '../css/adcloud.css';

const AdOpenTofu: React.FC = () => {

    // console.log("AdOpenTofu 렌더링됨");
    return (
        <div className="adopentofu-section-container">
            <div className="adopentofu-content">
                <h2>🎬 OpenTofu Platform Tutorial</h2>
                <p style={{ fontSize: "16px", paddingTop: "30px", paddingBottom: "30px" }}>For a step-by-step guide using OpenTofu, watch our YouTube tutorial</p>
                <a 
                    className="adcloud-button"
                    href="https://youtube.com/@studio.opentofu?si=5C2QCZSy3bkLXC8e"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: "none" }}
                >
                    Watch Tutorial
                </a>
            </div>
        </div>
    )
}

export default AdOpenTofu;