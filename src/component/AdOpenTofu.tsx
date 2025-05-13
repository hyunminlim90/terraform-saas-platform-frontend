import React from 'react';

import '../css/adopentofu.css';

const AdOpenTofu: React.FC = () => {

    // console.log("AdOpenTofu 렌더링됨");
    return (
        <div className="adopentofu-section-container">
            <div className="adopentofu-content">
                <h2>📘 OpenTofu 완전 입문 가이드</h2>
                <p>Terraform 대체제, 지금 배우고 시작하세요</p>
                <a className="adopentofu-link" href="#" target="_blank" rel="noopener noreferrer">
                    무료 PDF 다운로드
                </a>
            </div>
        </div>
    )
}

export default AdOpenTofu;