import React from 'react';
import { toast } from 'react-toastify';

import '../css/resource-save-modal.css';

import { ToastContext } from '../context/ToastContext';
import { GlobalContext } from '../context/GlobalContext';
import { SearchContext } from '../context/SearchContext';
import { ApiContext } from '../context/ApiContext';
import { FormValidationContext } from '../context/FormValidationContext';
import { LoadingContext } from '../context/LoadingContext';

const DuplicateDraftToTargetModal: React.FC = () => {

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

    const {
        filteredDraftItems
    } = React.useContext(SearchContext);

    const [resourceSaveName, setResourceSaveName] = React.useState('');

    const handleSaveNameChange = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const original = e.target.value;
        const safe = xssSafeInput(original);
    
        let filtered = safe;
    
        if (/[ㄱ-ㅎㅏ-ㅣ가-힣]/.test(filtered)) {
            toast.error('저장할 이름에는 한글을 입력할 수 없습니다.', toastOptions.message);
        }
    
        if (/\s/.test(filtered)) {
            toast.error('저장할 이름에는 공백을 입력할 수 없습니다.', toastOptions.message);
        }
    
        filtered = filtered.replace(/[ㄱ-ㅎㅏ-ㅣ가-힣]/g, '').replace(/\s/g, '');
    
        if (/@/.test(filtered)) {
            toast.error('저장할 이름에는 @를 입력할 수 없습니다.', toastOptions.message);
            filtered = filtered.replace(/@/g, '');
        }
    
        const invalidChars = /[^a-zA-Z0-9._-]/g;
        if (invalidChars.test(filtered)) {
            toast.error('저장할 이름에는 영문, 숫자, 특수문자(._-)만 입력 가능합니다.', toastOptions.message);
        }
    
        filtered = filtered.replace(invalidChars, '');

        if (filtered.length > 40) {
            toast.error('파일 이름은 40자 이하로 입력해주세요.', toastOptions.message);
            return;
        }
    
        setResourceSaveName(filtered);
    }, [xssSafeInput, toastOptions]);

    const handleSaveResource = async () => {

        setIsLoading(true);

        if (!resourceSaveName.trim()) {
            toast.error("저장할 이름을 입력해주세요.", toastOptions.message);
            return;
        }

        const accountId = selectedAccount.split(',')[0];
        const regionCode = selectedRegion.split(' ')[0];
    
        if (
            selectedAccount === '----선택하세요----' ||
            selectedRegion === '' ||
            tab === '' ||
            !accountId ||
            !regionCode
        ) {
            toast.error("계정, 리전, 서비스 모두 선택해 주세요.", toastOptions.message);
            return;
        }
    
        const matchedToken = tokens.find((token) => { return token.accountId === selectedAccount } );
    
        if (!matchedToken) {
            toast.error("선택된 계정에 대한 자격 증명 토큰이 없습니다. 다시 시도해 주세요.", toastOptions.message);
            return;
        }
        
        if (authUserIndexRef.current !== null) {
            await saveResourceFetchApi(
                matchedToken,
                regionCode,
                authUserIndexRef.current,
                tab,
                resourceSaveName,
                {}
            );
        }

        setResourceSaveName('');
        setIsLoading(false);
    };

    // console.log("DuplicateDraftToTargetModal 렌더링됨");
    return (
        <div className="resource-save-modal-overlay">
            <div className="resource-save-modal-save-name-wrapper">
                <p className="resource-save-modal-save-name-message">저장할 이름을 입력하세요</p>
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
};

export default DuplicateDraftToTargetModal;


/**
 
// 실제 백엔드로 보낼 때 가공된 데이터. [ [{..}, {..}], [{..}, {..}] ] (백엔드에서 중첩 반복문으로 save 처리)
const listsOnly = filteredDraftItems.map((item) => item.find((el) => Array.isArray(el)));

console.log(listsOnly);

 */