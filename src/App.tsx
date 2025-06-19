import './types/i18n';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { ToastProvider } from './context/ToastContext';
import { GlobalProvider } from './context/GlobalContext';
import { AwsColumnProvider } from './context/AwsColumnContext';
import { SearchProvider } from './context/SearchContext';
import { AwsPaginationProvider } from './context/AwsPaginationContext';
import { NavProvider } from './context/NavContext';
import { LoadingProvider } from './context/LoadingContext';
import { FormValidationProvider } from './context/FormValidationContext';
import { AuthProvider } from './context/AuthContext';
import { EmitterProvider } from './context/EmitterContext';
import { ApiProvider } from './context/ApiContext';
import { TofuExecutorProvider } from './context/TofuExecutorContext';
import { AwsHandleProvider } from './context/AwsHandleContext';
import { AwsInlineEditingProvider } from './context/AwsInlineEditingContext';
import { FormattingProvider } from './context/FormattingContext';
import { JsonProvider } from './context/JsonContext';
import { ParsingProvider } from './context/ParsingContext';
import { FormFieldHandleProvider } from './context/FormFieldHandleContext';
import { AwsResourceFormSliderProvider } from './context/AwsResourceFormSliderContext';

import MainPage from "./page/MainPage";
import ErrorPage from "./page/ErrorPage";
import LoginPage from "./page/LoginPage";
import SignUpPage from "./page/SignUpPage";
import StsInputPage from "./page/StsInputPage";
import StsTokenListPage from "./page/StsTokenListPage";
import AwsResourceStatePage from "./page/AwsResourceStatePage";
import AwsResourceUpdatePage from "./page/AwsResourceUpdatePage";
import AwsResourceCreatePage from "./page/AwsResourceCreatePage";
import AwsDraftVersionPage from "./page/AwsDraftVersionPage";
import AwsResourceDeletePage from "./page/AwsResourceDeletePage";

import Layout from './component/Layout'
import ProtectedRoute from './component/ProtectedRoute'

function App() {
    return (
        <Router>
            <GlobalProvider>
                <ToastProvider>
                    <AwsColumnProvider>
                        <ParsingProvider>
                            <SearchProvider>
                                <AwsPaginationProvider>
                                    <LoadingProvider>
                                        <FormValidationProvider>
                                            <AuthProvider>
                                                <EmitterProvider>
                                                    <FormattingProvider>
                                                        <JsonProvider>
                                                            <ApiProvider>
                                                                <TofuExecutorProvider>
                                                                    <AwsHandleProvider>
                                                                        <AwsInlineEditingProvider>
                                                                            <NavProvider>
                                                                                <FormFieldHandleProvider>
                                                                                    <AwsResourceFormSliderProvider>

                                                                                        <Routes>
                                                                                            <Route path="/" element={<Layout />}> 
                                                                                                <Route index element={<MainPage />} />
                                                                                                <Route path="login" element={<LoginPage />} />
                                                                                                <Route path="signup" element={<SignUpPage />} />

                                                                                                <Route path="sts/input" element={
                                                                                                    <ProtectedRoute>
                                                                                                        <StsInputPage />
                                                                                                    </ProtectedRoute>
                                                                                                } />
                                                                                                <Route path="sts/token-list" element={
                                                                                                    <ProtectedRoute>
                                                                                                        <StsTokenListPage />
                                                                                                    </ProtectedRoute>
                                                                                                } />

                                                                                                <Route path="aws/resource/state" element={
                                                                                                    <ProtectedRoute>
                                                                                                        <AwsResourceStatePage />
                                                                                                    </ProtectedRoute>
                                                                                                } />

                                                                                                <Route path="aws/resource/update" element={
                                                                                                    <ProtectedRoute>
                                                                                                        <AwsResourceUpdatePage />
                                                                                                    </ProtectedRoute>
                                                                                                } />

                                                                                                <Route path="aws/resource/create" element={
                                                                                                    <ProtectedRoute>
                                                                                                        <AwsResourceCreatePage />
                                                                                                    </ProtectedRoute>
                                                                                                } />

                                                                                                <Route path="aws/draft/version" element={
                                                                                                    <ProtectedRoute>
                                                                                                        <AwsDraftVersionPage />
                                                                                                    </ProtectedRoute>
                                                                                                } />

                                                                                                <Route path="aws/resource/delete" element={
                                                                                                    <ProtectedRoute>
                                                                                                        <AwsResourceDeletePage />
                                                                                                    </ProtectedRoute>
                                                                                                } />

                                                                                                <Route path="*" element={<ErrorPage />} />
                                                                                            </Route>
                                                                                        </Routes>
                                                                                        
                                                                                    </AwsResourceFormSliderProvider>
                                                                                </FormFieldHandleProvider>
                                                                            </NavProvider>
                                                                        </AwsInlineEditingProvider>
                                                                    </AwsHandleProvider>
                                                                </TofuExecutorProvider>
                                                            </ApiProvider>
                                                        </JsonProvider>
                                                    </FormattingProvider>
                                                </EmitterProvider>
                                            </AuthProvider>
                                        </FormValidationProvider>
                                    </LoadingProvider>
                                </AwsPaginationProvider>
                            </SearchProvider>
                        </ParsingProvider>
                    </AwsColumnProvider>
                </ToastProvider>
            </GlobalProvider>
        </Router>
    );
}

export default App;