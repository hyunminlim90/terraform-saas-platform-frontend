import React from 'react';

import AdCloud from "../component/AdCloud"
import AdOpenTofu from "../component/AdOpenTofu"
import AdCopyright from "../component/AdCopyright"

import '../css/main-page.css';

const MainPage: React.FC = () => {

    const bottomRef = React.useRef<HTMLDivElement>(null);
    const [atBottom, setAtBottom] = React.useState(false);

    React.useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => setAtBottom(entry.isIntersecting),
            { threshold: 1.0 }
        );
        if (bottomRef.current) { observer.observe(bottomRef.current); }
        return () => { if (bottomRef.current) observer.unobserve(bottomRef.current); };
    }, []);
    
    // console.log("MainPage 렌더링됨");
    return (
        <div className="main-page-group">
            <div className="main-page-content">

                <div className="main-page-scroll-indicator">
                    {atBottom ? <span className="up">{'«'}</span> : <span className="down">{'«'}</span>}
                </div>

                <div className='main-page-section-content'>
                    <section><AdCloud /></section>
                    <section><AdOpenTofu /></section>
                    <section><AdCopyright /></section>
                    {/* <section><Blur /></section> */}
                </div>

                <div ref={bottomRef} style={{ height: "1px" }} />

            </div>
        </div>
    )
}

export default MainPage;