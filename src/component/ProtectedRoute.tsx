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

    const location = useLocation();

    // React.useEffect(() => {
    //     if (
    //         !initialLoad &&
    //         location.pathname !== '/' &&
    //         location.pathname !== '/login' &&
    //         location.pathname !== '/signup'
    //     ) {
    //         loginStatusFetchApi();
    //     } 
    // }, [location]);

    // React.useEffect(() => { loginStatusFetchApi(); }, []);

    // const loginStatusFetchApi = () => {
    //     fetch("https://java-sso.opentofu.click:1443/api/v1/auth/login-check", {
    //         method: 'POST',
    //         headers: {
    //             'Content-Type': 'application/json'
    //         },
    //         body: JSON.stringify({
    //         }),
    //         credentials: 'include'
    //     })
    //     .then((response) => {
    //         if (response.ok) {
    //             setLoggedIn(true);
    //         } else if (response.status === 401) {
    //             setLoggedIn(false);
    //         }
    //     })
    //     .catch((error) => {
    //     });
    // };

    if (!authChecked) {
        return <></>
    }
    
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
