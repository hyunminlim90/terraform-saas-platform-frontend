import React from 'react';

import '../css/adopentofu.css';

const AdCopyright: React.FC = () => {

    // console.log("AdCopyright 렌더링됨");
    return (
        <div className="adopentofu-section-container">
            <div className="adopentofu-content">
                <h2>🛡 Legal Notice</h2>
                <p style={{ fontSize: "15px", lineHeight: "1.8", paddingTop: "20px" }}>
                    This project was developed independently for personal learning purposes and 
                    is based solely on publicly available OpenTofu/Terraform specifications. 
                    It does not use company resources or proprietary information. 
                    The platform provides a generic web interface for managing these resources 
                    and does not include any specific organizational practices or configurations.
                </p>
                <p style={{ fontSize: "14px", lineHeight: "1.8", paddingBottom: "20px" }}>
                    This project is for educational purposes only and is not intended for production or commercial use.
                    While the site may include ads or donation links, it remains primarily for learning and educational purposes.
                </p>
                <h3>Development Start Date: 2026</h3>
            </div>
        </div>
    )
}

export default AdCopyright;