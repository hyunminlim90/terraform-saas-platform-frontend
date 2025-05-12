import React from 'react';

import '../css/aws-resource-delete-page.css';

import { ApiContext } from '../context/ApiContext';
import { SearchContext } from '../context/SearchContext';
import { AwsPaginationContext } from '../context/AwsPaginationContext';
import { GlobalContext } from '../context/GlobalContext';

const AwsResourceDeletePage: React.FC = () => {

    const {
        authEmail,

        tab
    } = React.useContext(GlobalContext);

    const {
        loadStsTokensFetchApi
    } = React.useContext(ApiContext);

    const {
        searchTerm
    } = React.useContext(SearchContext);

    const {
        currentPage,
        setCurrentPage
    } = React.useContext(AwsPaginationContext);

    React.useEffect(() => {
        loadStsTokensFetchApi(
            'java-sts.opentofu.click:2443',
            '/api/v1/request/aws-accounts',
            authEmail
        );
    }, []);

    React.useEffect(() => {
        if (currentPage !== 1) {
            setCurrentPage(1);
        }
    }, [tab, searchTerm]);

    console.log("AwsResourceDeletePage 렌더링됨");
    return (
        <div className="error-page-group">
            <div className="error-page-content">
                <h1>🚫 delete ...</h1>
                <p>요청하신 페이지가 존재하지 않거나 이동되었어요.</p>
                <a href="/" className="error-page-button">홈으로 돌아가기</a>
            </div>
        </div>
    )
}

export default AwsResourceDeletePage;
