import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { GlobalProvider } from './context/GlobalContext';
import { NavProvider } from './context/NavContext';
import { LoadingProvider } from './context/LoadingContext';
import { AuthProvider } from './context/AuthContext';
import { ApiProvider } from './context/ApiContext';

import MainPage from "./page/MainPage";
import ErrorPage from "./page/ErrorPage";
import LoginPage from "./page/LoginPage";
import SignUpPage from "./page/SignUpPage";

import Layout from './component/Layout'

function App() {
    return (
        <Router>
            <GlobalProvider>
                <LoadingProvider>
                    <AuthProvider>
                        <ApiProvider>
                            <NavProvider>

                                <Routes>
                                    <Route path="/" element={<Layout />}> 
                                        <Route index element={<MainPage />} />
                                        <Route path="login" element={<LoginPage />} />
                                        <Route path="signup" element={<SignUpPage />} />


                                        <Route path="*" element={<ErrorPage />} />
                                    </Route>
                                </Routes>

                            </NavProvider>
                        </ApiProvider>
                    </AuthProvider>
                </LoadingProvider>
            </GlobalProvider>
        </Router>
    );
}

export default App;