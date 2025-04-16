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

    return (
        <div className='layout-component'>
            <Nav />
            {
                isLoading && (
                    <div className="global-loading-overlay">
                        <div className="spinner" />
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