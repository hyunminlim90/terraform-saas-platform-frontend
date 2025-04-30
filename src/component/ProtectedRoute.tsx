import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

import { ProtectedRouteProps } from '../types/ProtectedRoute';

import { AuthContext } from '../context/AuthContext';
import { LoadingContext } from '../context/LoadingContext';
import { GlobalContext } from '../context/GlobalContext';

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {

    const {
        setIsLoading
    } = React.useContext(LoadingContext);

    const {
        authIsEnabled,

        authChecked,

        isLoggedIn
    } = React.useContext(GlobalContext);

    React.useEffect(() => {
        if (!authChecked) {
            setIsLoading(true);
        } else {
            setIsLoading(false);
        }
    }, [authChecked]);

    const location = useLocation();
    
    if (!isLoggedIn) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // if (isLoggedIn && !authIsEnabled) {
    //     if (location.pathname !== "/signup/confirm") {
    //         return <Navigate to="/signup/confirm" state={{ from: location }} replace />;
    //     }
    //     return <>{children}</>;
    // }
    
    return <>{children}</>;
}

export default ProtectedRoute;
