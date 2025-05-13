import React from 'react';

import { NavContext } from '../context/NavContext';

import AdCloud from "../component/AdCloud"
import AdOpenTofu from "../component/AdOpenTofu"

import '../css/error-page.css';

const ErrorPage: React.FC = () => {

    // console.log("ErrorPage 렌더링됨");
    return (
        <div className="error-page-group">
            <div className="error-page-content">
                <h1>🚫 페이지를 찾을 수 없습니다</h1>
                <p>요청하신 페이지가 존재하지 않거나 이동되었어요.</p>
                <a href="/" className="error-page-button">홈으로 돌아가기</a>
            </div>
        </div>
    )
}

export default ErrorPage;