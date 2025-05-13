import React from 'react';

import '../css/adcloud.css';

const AdCloud: React.FC = () => {

    // console.log("AdCloud 렌더링됨");
    return (
        <div className="adcloud-section-container">
            <div className="adcloud-content">
                <h2>💸 스타트업 전용 클라우드 크레딧</h2>
                <p>AWS, GCP, Azure 최대 $100,000까지 받으세요</p>
                <button className="adcloud-button">무료 신청하기</button>
            </div>
        </div>
    )
}

export default AdCloud;