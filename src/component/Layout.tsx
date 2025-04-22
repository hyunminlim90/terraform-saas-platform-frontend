import React from 'react';
import { Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import Nav from './Nav';

import { NavContext } from '../context/NavContext';
import { LoadingContext } from '../context/LoadingContext';

import '../css/layout.css';

const Layout: React.FC = () => {

    const { hoveredItem } = React.useContext(NavContext);
    const { isLoading }   = React.useContext(LoadingContext);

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
        let interval: NodeJS.Timeout | undefined;
        let timeout: NodeJS.Timeout | undefined;
    
        if (isLoading) {
            setProgress(0);
    
            interval = setInterval(() => {
                setProgress(prev => {
                    if (prev < 65) return prev + 0.6;
                    if (prev < 85) return prev + 0.6;
                    if (prev < 95) return prev + 0.6;
                    return prev;
                });
            }, 10);
        } else {
            if (interval) clearInterval(interval);
    
            interval = setInterval(() => {
                setProgress(prev => {
                    if (prev < 100) return prev + 1;
                    clearInterval(interval!);
                    timeout = setTimeout(() => {
                        setProgress(0);
                    }, 300);
                    return 100;
                });
            }, 16);
    
        }
    
        return () => {
            if (interval) clearInterval(interval);
            if (timeout) clearTimeout(timeout);
        };
    }, [isLoading]);    
    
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