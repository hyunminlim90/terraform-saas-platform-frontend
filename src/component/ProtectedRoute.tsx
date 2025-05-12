import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

import { ProtectedRouteProps } from '../types/ProtectedRoute';

import { LoadingContext } from '../context/LoadingContext';
import { GlobalContext } from '../context/GlobalContext';

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {

    const {
        authIsEnabledRef,

        authCheckedRef,

        isLoggedInRef
    } = React.useContext(GlobalContext);

    const location = useLocation();

    if (!authCheckedRef.current) {
        return <Navigate to={location.pathname} replace />
    }
    
    if (!isLoggedInRef.current) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // if (isLoggedIn && !authIsEnabled) {
    //     if (location.pathname !== "/signup/confirm") {
    //         return <Navigate to="/signup/confirm" state={{ from: location }} replace />;
    //     }
    //     return <>{children}</>;
    // }
    
    console.log("ProtectedRoute 렌더링됨");
    return <>{children}</>;
}

export default ProtectedRoute;
