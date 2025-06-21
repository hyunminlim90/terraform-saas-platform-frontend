import React from 'react';
import { useLocation } from 'react-router-dom';

import '../css/aws-resource-update-page.css';

import { SearchContext } from '../context/SearchContext';
import { AwsResourceFormSliderContext } from '../context/AwsResourceFormSliderContext';

const AwsResourceFormHeaderSearch: React.FC = () => {

    const location = useLocation();

    const {
        showSearchForm,

        viewUpdateMode
    } = React.useContext(AwsResourceFormSliderContext);

    const {
        searchTerm,
        setSearchTerm
    } = React.useContext(SearchContext);

    return (
        <>
            {
                showSearchForm && viewUpdateMode === 'card' && (
                    <div style={{ display: 'flex', justifyContent: 'center' }} >
                        <input
                            id='aws-resource-update-page-search-content-input-id'
                            className="aws-resource-update-page-search-content-input"
                            style={{ marginBottom: '2.5rem', flex: 'none' }}
                            type="text"
                            placeholder="🔍 Tag Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                )
            }
        </>
    )
}

export default AwsResourceFormHeaderSearch;
