import React from 'react';
import { Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import Nav from './Nav';

import { NavContext } from '../context/NavContext';
import { LoadingContext } from '../context/LoadingContext';

import '../css/layout.css';

const Layout: React.FC = () => {

    const { 
        hoveredItem
    } = React.useContext(NavContext);

    const { 
        isLoading
     } = React.useContext(LoadingContext);

    const [showBlur, setShowBlur] = React.useState(false);
    const [progress, setProgress] = React.useState(0);

    React.useEffect(() => {
        if (hoveredItem) {
            setShowBlur(true);
        } else {
            const timeout = setTimeout(() => {
                setShowBlur(false);
            }, 0);
            return () => clearTimeout(timeout);
        }
    }, [hoveredItem]);    

    React.useEffect(() => {
        let interval: NodeJS.Timeout | null = null;
        let timeout: NodeJS.Timeout | null = null;
    
        if (isLoading) {
            interval = setInterval(() => {
                setProgress(prev => {
                    const next = Math.min(prev + 1, 100);
                    return next;
                });
            }, 16);
        } else {
            setProgress(prev => (prev < 100 ? 100 : prev));

            timeout = setTimeout(() => {
                setProgress(0);
            }, 500);
        }
    
        return () => {
            if (interval) clearInterval(interval);
            if (timeout) clearTimeout(timeout);
        };
    }, [isLoading]);    

    console.log("Layout 렌더링됨, isLoading =", isLoading);
    
    return (
        <div className='layout-component'>
            <Nav />
            {
                isLoading && (
                    <div className="top-loading-bar-container">
                        <div className="top-loading-bar" style={{ width: `${progress}%` }}></div>
                        <span className="loading-percent-text">{Math.floor(progress)}%</span>
                    </div>
                )
            }
            <div className={`layout-group ${showBlur ? 'blurred' : ''}`}>
                <Outlet />
            </div>
            <ToastContainer
                position="top-center"
                className="layout-custom-toast"
                toastClassName="custom-toast"
            />
        </div>
    )
}

export default Layout;
