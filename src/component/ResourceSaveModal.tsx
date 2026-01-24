import React from 'react';
import { toast } from 'react-toastify';

import '../css/resource-save-modal.css';

import { ToastContext } from '../context/ToastContext';
import { GlobalContext } from '../context/GlobalContext';
import { ApiContext } from '../context/ApiContext';
import { FormValidationContext } from '../context/FormValidationContext';
import { LoadingContext } from '../context/LoadingContext';

const ResourceSaveModal: React.FC<{ resource: { [key: string]: any[] } }> = React.memo(({ resource }) => {

    const {
        toastOptions
    } = React.useContext(ToastContext);

    const {
        authUserIndexRef,

        setShowSaveModal,

        selectedAccount,
        selectedRegion,
        tab,

        tokens
    } = React.useContext(GlobalContext);

    const {
        saveResourceFetchApi
    } = React.useContext(ApiContext);

    const {
        xssSafeInput
    } = React.useContext(FormValidationContext);

    const {
        setIsLoading
    } = React.useContext(LoadingContext);

    const [resourceSaveName, setResourceSaveName] = React.useState('');

    const handleSaveNameChange = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const original = e.target.value;
        const safe = xssSafeInput(original);
    
        let filtered = safe;
    
        if (/[ㄱ-ㅎㅏ-ㅣ가-힣]/.test(filtered)) {
            toast.error('The name must use only English letters and standard characters.', toastOptions.message);
        }
    
        if (/\s/.test(filtered)) {
            toast.error('The name cannot contain whitespace characters.', toastOptions.message);
        }
    
        filtered = filtered.replace(/[ㄱ-ㅎㅏ-ㅣ가-힣]/g, '').replace(/\s/g, '');
    
        if (/@/.test(filtered)) {
            toast.error('The name cannot contain the "@" character.', toastOptions.message);
            filtered = filtered.replace(/@/g, '');
        }
    
        const invalidChars = /[^a-zA-Z0-9._-]/g;
        if (invalidChars.test(filtered)) {
            toast.error('The name can only contain letters, numbers, and the special characters (._-).', toastOptions.message);
        }
    
        filtered = filtered.replace(invalidChars, '');

        if (filtered.length > 44) {
            toast.error('The name must be 44 characters or fewer.', toastOptions.message);
            return;
        }
    
        setResourceSaveName(filtered);
    }, [xssSafeInput, toastOptions]);

    const handleSaveResource = async () => {

        setIsLoading(true);

        if (!resourceSaveName.trim()) {
            toast.error("Please enter a name to save.", toastOptions.message);
            return;
        }

        const accountId = selectedAccount.split(',')[0];
        const regionCode = selectedRegion.split(' ')[0];
    
        if (
            selectedAccount === '----select----' ||
            selectedRegion === '' ||
            tab === '' ||
            !accountId ||
            !regionCode
        ) {
            toast.error("Please select an account, a region, and a service.", toastOptions.message);
            return;
        }
    
        const matchedToken = tokens.find((token) => { return token.account_id === selectedAccount } );
    
        if (!matchedToken) {
            toast.error("There is no credential token available for the selected account. Please try again.", toastOptions.message);
            return;
        }
        
        if (authUserIndexRef.current !== null) {
            await saveResourceFetchApi(
                matchedToken,
                regionCode,
                authUserIndexRef.current,
                tab,
                resourceSaveName,
                resource
            );
        }
        
        setResourceSaveName('');
        setIsLoading(false);
    };

    // console.log("ResourceSaveModal 렌더링됨");
    return (
        <div className="resource-save-modal-overlay">
            <div className="resource-save-modal-save-name-wrapper">
                <p className="resource-save-modal-save-name-message">Please enter a name to save</p>
                <input
                    type="text"
                    className="resource-save-modal-save-name-input"
                    value={resourceSaveName}
                    onChange={handleSaveNameChange}
                    placeholder="예: update.yymmdd.task-v1, restore.yymmdd.task-v1"
                />
                <div className="resource-save-modal-save-name-buttons">
                    <button
                        className="resource-save-modal-save-name-cancel-btn"
                        onClick={() => setShowSaveModal(false)}
                    >
                        Cancel
                    </button>
                    <button
                        className="resource-save-modal-save-name-confirm-btn"
                        onClick={handleSaveResource}
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    )
});

export default ResourceSaveModal;
