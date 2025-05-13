import React from 'react';

import AdCloud from "../component/AdCloud"
import AdOpenTofu from "../component/AdOpenTofu"

import '../css/main-page.css';

const MainPage: React.FC = () => {
    
    // console.log("MainPage 렌더링됨");
    return (
        <div className="main-page-group">
            <div className="main-page-content">

                <div className='main-page-section-content'>
                    <section><AdCloud /></section>
                    <section><AdOpenTofu /></section>
                    {/* <section><Blur /></section> */}
                </div>

            </div>
        </div>
    )
}

export default MainPage;