import React from 'react';
import { toast } from 'react-toastify';
import Select, { MultiValue } from 'react-select';

import '../css/resource-save-modal.css';
import '../css/sidebar.css';

import { ToastContext } from '../context/ToastContext';
import { GlobalContext } from '../context/GlobalContext';
import { SearchContext } from '../context/SearchContext';
import { ApiContext } from '../context/ApiContext';
import { LoadingContext } from '../context/LoadingContext';
import { AwsHandleContext } from '../context/AwsHandleContext';
import { FormattingContext } from '../context/FormattingContext';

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

        regions,

        tokens
    } = React.useContext(GlobalContext);

    const {
        duplicateDraftFetchApi
    } = React.useContext(ApiContext);

    const {
        setIsLoading
    } = React.useContext(LoadingContext);

    const {
        filteredDraftItems
    } = React.useContext(SearchContext);

    const {
        accounts
    } = React.useContext(AwsHandleContext);

    const {
        convertTopLevelKeysToSnakeCase
    } = React.useContext(FormattingContext);

    const [selectedDuplicateAccount, setSelectedDuplicateAccount]             = React.useState<string>('----select----');
    const [selectedDuplicateRegion, setSelectedDuplicateRegion]               = React.useState<string>('');
    const [selectedDuplicateDraftVersions, setSelectedDuplicateDraftVersions] = React.useState<{ value: string, label: string }[]>([]);

    const handleChange = (selected: MultiValue<{ value: string; label: string }>) => {
        setSelectedDuplicateDraftVersions([...selected]);
    };
    
    const options = filteredDraftItems.map((item) => item.find((el) => typeof el === 'string'))
        .filter((option): option is string => option !== undefined)
        .map((option) => ({ value: option, label: option }));

    const handleSaveResource = async () => {

        setIsLoading(true);

        const duplicateAccountId = selectedDuplicateAccount.split(',')[0];
        const duplicateRegionCode = selectedDuplicateRegion.split(' ')[0];

        if (
            selectedDuplicateAccount === '----select----' ||
            selectedDuplicateRegion === '' ||
            selectedDuplicateDraftVersions.length === 0 ||
            !duplicateAccountId ||
            !duplicateRegionCode
        ) {
            toast.error("Please select the target account, region, and records for replication.", toastOptions.message);
            setIsLoading(false);
            return;
        }

        const matchedToken = tokens.find((token) => { return token.accountId === selectedDuplicateAccount } );
    
        if (!matchedToken) {
            toast.error("No authentication token was found for the selected account. Please try again.", toastOptions.message);
            setIsLoading(false);
            return;
        }

        const duplicateDraftRecords = filteredDraftItems
            .filter((item): item is [string, any[]] => {
                return typeof item[0] === 'string' && selectedDuplicateDraftVersions.map((item) => item.value).includes(item[0]);
            })
            .map(([_, arr]) => Array.isArray(arr) ? arr : [])
            .map((innerList) => innerList.map((obj) => convertTopLevelKeysToSnakeCase(obj)));
      
        if (authUserIndexRef.current !== null) {
            await duplicateDraftFetchApi(
                matchedToken,
                duplicateRegionCode,
                authUserIndexRef.current,
                tab,
                duplicateDraftRecords
            );
        }

        setIsLoading(false);
    };

    // console.log("DuplicateDraftToTargetModal 렌더링됨");
    return (
        <div className="resource-save-modal-overlay">
            <div className="resource-save-modal-save-name-wrapper">

                <p className="resource-save-modal-save-name-message">Please enter the information to be duplicated</p>

                {/* 복제할 대상 계정 선택 */}
                <div className="sidebar-component-account-dropdown-group">
                    <label 
                        htmlFor="duplicate-component-account-dropdown-select-id"
                        style={{ marginTop: '20px', display: 'block', fontSize: '14px', fontWeight: 'normal' }}
                    >
                        Select Account
                    </label>
                    <select
                        id="duplicate-component-account-dropdown-select-id"
                        value={selectedDuplicateAccount}
                        onChange={
                            (e) => {
                                setSelectedDuplicateAccount(e.target.value);
                                setSelectedDuplicateRegion('');
                            }
                        }
                    >
                        {
                            accounts.map(
                                (acc, index) => (
                                    <option 
                                        key={index}
                                        value={acc.value}>
                                            {acc.label}
                                    </option>
                                )
                            )
                        }
                    </select>
                </div>

                {/* 복제할 대상 리전 선택 */}
                <div className="sidebar-component-region-dropdown-group">
                    <label 
                        htmlFor='duplicate-component-region-dropdown-select-id'
                        style={{ fontSize: '14px', fontWeight: 'normal' }}
                    >
                        Select Region
                    </label>
                    <select
                        id='duplicate-component-region-dropdown-select-id'
                        value={selectedDuplicateRegion}
                        onChange={(e) => {
                            const selectedValue = e.target.value;

                            if ((selectedValue.split(' ')[0] === selectedRegion.split(' ')[0]) && (selectedDuplicateAccount.split(',')[0] === selectedAccount.split(',')[0])) {
                                toast.error("Replication cannot be performed for the same account and region.", toastOptions.message);
                                setSelectedDuplicateRegion('');
                            } else {
                                setSelectedDuplicateRegion(e.target.value);
                            }
                        }}
                        disabled={!selectedDuplicateAccount || selectedDuplicateAccount === '----select----'}
                    >
                        <option value="">
                            ----select----
                        </option>
                        {
                            regions.map(
                                (region, index) => (
                                    <option 
                                        key={index}
                                        value={region}>
                                            {region}
                                    </option>
                                )
                            )
                        }
                    </select>
                </div>

                {/* 복제할 대상 임시 저장 버전 선택 */}
                <div className="sidebar-component-duplicate-draft-version-dropdown-group">
                    <label 
                        htmlFor='duplicate-component-draft-version-dropdown-select-id'
                        style={{ fontSize: '14px', fontWeight: 'normal' }}
                    >
                        Select Draft Records
                    </label>
                    <Select
                        inputId='duplicate-component-draft-version-dropdown-select-id'
                        isMulti
                        options={options}
                        value={selectedDuplicateDraftVersions}
                        onChange={handleChange}
                        closeMenuOnSelect={false}
                        hideSelectedOptions={false}
                        placeholder='----select----'
                        isDisabled={!selectedDuplicateAccount || selectedDuplicateAccount === '----select----' || !selectedDuplicateRegion || selectedDuplicateRegion === ''}
                        styles={{
                            control: (provided) => ({
                                ...provided,
                                fontSize: '14px',
                                fontWeight: 'normal',
                                backgroundColor: 'white',
                                border: '1px solid #ccc',
                                boxShadow: 'none',
                            }),
                            multiValueLabel: (provided) => ({
                            ...provided,
                            fontSize: '14px',
                            fontWeight: 'normal'
                            }),
                            option: (provided, state) => ({
                                ...provided,
                                fontSize: '14px',
                                fontWeight: 'normal',
                                color: '#333',
                                backgroundColor: state.isSelected ?
                                    '#cce5ff'
                                    : 
                                    state.isFocused ?
                                    '#f0f0f0'
                                    :
                                    'white'
                            }),
                            placeholder: (provided, state) => ({
                                ...provided,
                                fontSize: '14px',
                                fontWeight: 'normal',
                                fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
                                color: state.isDisabled ? 'rgb(204, 204, 204)' : '#000',
                                backgroundColor: 'white'
                              }),
                          }}
                    />
                </div>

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

받아야 할 목록.

1. 변경할 리전.
2. 변경할 어카운트.






백엔드에서 위 0, 1, 2에 대한 exist 조회. (matchedToken 에 있는 어카운트 아이디, 클라언트로받은 리전코드 사용)
복제
테스트 케이스 
1. 복제 후 중복 체크 (버전 하나씩 삭제하면서)


start : apiContext fetch 부분 백엔드 작업 중





 */