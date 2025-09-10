import React from 'react';
import { Tooltip } from '@mui/material';

import '../css/aws-resource-update-page.css';

import { GlobalContext } from '../context/GlobalContext';
import { SearchContext } from '../context/SearchContext';
import { AwsResourceFormSliderContext } from '../context/AwsResourceFormSliderContext';

const AwsResourceFormHeaderSearch: React.FC = () => {

    const {        
        createFormKeys,
        
        setFormDefaultValuesMap,

        getFormValuesRef
    } = React.useContext(GlobalContext);

    const {
        showSearchForm,

        viewUpdateMode
    } = React.useContext(AwsResourceFormSliderContext);

    const {
        searchTerm,
        setSearchTerm,

        handleFormSearch
    } = React.useContext(SearchContext);

    return (
        <>
            {
                showSearchForm && viewUpdateMode === 'card' && (
                    <div style={{ display: 'flex', justifyContent: 'center' }} >
                        <Tooltip title="Loading time may increase with more resources.." placement='top' slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <input
                                id='aws-resource-update-page-search-content-input-id'
                                className="aws-resource-update-page-search-content-input"
                                style={{ marginBottom: '2.5rem', flex: 'none' }}
                                type="text"
                                placeholder="🔍 Tag Search..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        handleFormSearch();
                                    }
                                }}
                                onFocus={() => {
                                    const filteredValues = Object.entries(getFormValuesRef.current)
                                        .filter(([key]) => createFormKeys.includes(Number(key)))
                                        .reduce((acc, [id, getter]) => {
                                            if (typeof getter === 'function') {
                                                acc[Number(id)] = getter();
                                            }
                                            return acc;
                                        }, {} as Record<number, any>);

                                    setFormDefaultValuesMap((prev) => ({ ...prev, ...filteredValues }));
                                    
                                    console.log('filteredValues: ', filteredValues)
                                }}                            
                            />
                        </Tooltip>
                    </div>
                )
            }
        </>
    )
}

export default AwsResourceFormHeaderSearch;
