import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { NavProvider } from './context/NavContext';

import MainPage from "./page/MainPage";
import ErrorPage from "./page/ErrorPage";
import LoginPage from "./page/LoginPage";
import SignUpPage from "./page/SignUpPage";

import Nav from './component/Nav'
import Layout from './component/Layout'

function App() {
    return (
        <Router>
            <NavProvider>
                <Routes>
                    <Route path="/" element={<Layout />}> 
                        <Route index element={<MainPage />} />
                        <Route path="login" element={<LoginPage />} />
                        <Route path="signup" element={<SignUpPage />} />


                        <Route path="*" element={<ErrorPage />} />
                    </Route>
                </Routes>
            {/* </EtcProvider> */} {/* 새로운 EtcProvider 도 동일하게 추가 가능 */}
            </NavProvider>
        </Router>
    );
}

export default App;