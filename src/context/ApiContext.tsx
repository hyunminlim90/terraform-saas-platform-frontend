import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';

import { ApiProviderProps, ApiContextType } from '../types/context/ApiContext';
import { Token } from '../types/context/GlobalContext';

import { ToastContext } from '../context/ToastContext';
import { GlobalContext } from '../context/GlobalContext';
import { EmitterContext } from './EmitterContext';
import { LoadingContext } from './LoadingContext';

export const ApiContext = React.createContext<ApiContextType>({
    signupFetchApi: async (fetchDomain: string, fetchUrl: string, email: string, password: string) => {},
    validationCodeFetchApi: async (fetchDomain: string, fetchUrl: string, email: string) => {},
    loginFetchApi: async (fetchDomain: string, fetchUrl: string, email: string, password: string) => {},
    addStsTokenFetchApi: async (fetchDomain: string, fetchUrl: string, email: string, accessKey: string, secretKey: string, sessionToken: string) => {},
    loadStsTokensFetchApi: async (fetchDomain: string, fetchUrl: string, email: string) => {},
    autoClearFetchApi: async (fetchDomain: string, fetchUrl: string, tokens: Token[]) => {},
    deleteTokenFetchApi: async (fetchDomain: string, fetchUrl: string, accountId: string) => {},
    loadResourceFetchApi: async (matchedToken: Token, regionCode: string, authUserIndex: string, tab: string, isManualRefresh: boolean) => {},
    saveResourceFetchApi: async (matchedToken: Token, regionCode: string, authUserIndex: string, tab: string, resourceSaveName: string, resource: Record<string, any> | null) => {},
    loadDraftVersionFetchApi: async (matchedToken: Token, regionCode: string, authUserIndex: string, tab: string) => {},
    execTofuCmdFetchApi: async (matchedToken: Token, regionCode: string, authUserIndex: string, tab: string, items: any[], cmd: string) => {},
    draftDeleteFetchApi: async (matchedToken: Token, regionCode: string, authUserIndex: string, tab: string, resourceSaveName: string) => {},
    duplicateDraftFetchApi: async (matchedToken: Token, duplicateRegionCode: string, authUserIndex: string, tab: string, duplicateDraftRecords: Array<Array<Record<string, any>>>) => {},

    emailVerificationCode: null,
    setEmailVerificationCode: () => {}
});

export const ApiProvider = ({ children }: ApiProviderProps) => {

    const navigate = useNavigate();
    const location = useLocation(); 
    const from = location.state?.from?.pathname || '/';

    const {
        toastOptions
    } = React.useContext(ToastContext);

    const { 
        emitterUniqueIdRef,

        connectStream,
        handleCloseLogViewer
    } = React.useContext(EmitterContext);

    const { 
        setIsLoading
    } = React.useContext(LoadingContext);

    const {
        setEmailCodeTimerActive,

        authEmail,
        authSetEmail,

        isLoggedInRef,
        authIsAdminRef,
        authIsEnabledRef,
        authUserIndexRef,
        tofuCmdRef,

        awsCloudStsCsrfToken,

        startTokenExpirationTimer,

        csrfTokenFetchApi,

        setTokens,

        setResource,

        setRefreshResource,

        setTab,

        setDraftVersion,

        resolveResourceApiConfig,

        setShowSaveModal
    } = React.useContext(GlobalContext);

    const [emailVerificationCode, setEmailVerificationCode] = React.useState<string | null>(null);

    const handleLoginSuccess = (expiresIn: number) => {
        startTokenExpirationTimer(expiresIn);
    };

    /**
     * 
     * @param matchedToken 
     * @param duplicateRegionCode 
     * @param authUserIndex 
     * @param tab 
     * @param duplicateDraftRecords 
     * 
     * Aws Draft Version 을 복제하는 API 호출 템플릿
     */
    const duplicateDraftFetchApi = async (
        matchedToken: Token,
        duplicateRegionCode: string,
        authUserIndex: string,
        tab: string,
        duplicateDraftRecords: Array<Array<Record<string, any>>>
    ) => {
        try {
            await duplicateDraftTask1 (
                matchedToken,
                duplicateRegionCode,
                authUserIndex,
                tab,
                duplicateDraftRecords
            );
        } catch (error) {
            // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
        } finally {
            setIsLoading(false);
        }
    };

        const duplicateDraftTask1 = async (
            matchedToken: Token,
            duplicateRegionCode: string,
            authUserIndex: string,
            tab: string,
            duplicateDraftRecords: Array<Array<Record<string, any>>>
        ) => {
            try {
                const config = resolveResourceApiConfig(tab);
                const [
                    response1
                ] = await Promise.all([
                    // response1
                    fetch(`https://${config.fetchDomain}/api/v1/request/aws-resources/duplicate-draft/${config.fetchUrl}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'X-XSRF-TOKEN': config.csrf
                        },
                        body: JSON.stringify({
                            'token': matchedToken,
                            'region_code': duplicateRegionCode,
                            'auth_user_index': authUserIndex,
                            'duplicate_draft_version': duplicateDraftRecords
                        }),
                        credentials: 'include'
                    })
                ]);
                if (response1.ok) {
                    const data = await response1.json()
                    console.log('data: ', data)
                    if (data.result === 'Operation succeeded') {
                        toast.success(`The records duplication has been successfully executed.`, toastOptions.message);
                        setShowSaveModal(false);
                    } else if (Array.isArray(data.result)) {
                        toast.error(`The record already exists: ${data.result?.join(", ")}. Please try again.`, toastOptions.message);
                    }
                } else {
                    const data = await response1.json()
                    console.log(data);
                }
            } catch (error) {
                // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
            } finally {
            }
        };

    /**
     * 
     * @param matchedToken 
     * @param regionCode 
     * @param authUserIndex 
     * @param tab 
     * @param resourceSaveName 
     * 
     * Aws Draft Version 을 삭제하는 API 호출 템플릿
     */
    const draftDeleteFetchApi = async (
        matchedToken: Token,
        regionCode: string,
        authUserIndex: string,
        tab: string,
        resourceSaveName: string
    ) => {
        try {
            await draftDeleteTask1 (
                matchedToken,
                regionCode,
                authUserIndex,
                tab,
                resourceSaveName
            );
        } catch (error) {
            // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
        } finally {
            setIsLoading(false);
        }
    };

        const draftDeleteTask1 = async (
            matchedToken: Token,
            regionCode: string,
            authUserIndex: string,
            tab: string,
            resourceSaveName: string
        ) => {
            try {
                const config = resolveResourceApiConfig(tab);
                const [
                    response1
                ] = await Promise.all([
                    // response1
                    fetch(`https://${config.fetchDomain}/api/v1/request/aws-resources/delete-draft/${config.fetchUrl}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'X-XSRF-TOKEN': config.csrf
                        },
                        body: JSON.stringify({
                            'token': matchedToken,
                            'region_code': regionCode,
                            'auth_user_index': authUserIndex,
                            'resource_save_name': resourceSaveName
                        }),
                        credentials: 'include'
                    })
                ]);
                if (response1.ok) {
                    const data = response1.json()
                    console.log('data: ', data)
                    toast.success(`[${tab}]   ›   ${resourceSaveName} version deleted successfully.`, toastOptions.message);
                } else {
                    const data = response1.json()
                    console.log(data);
                    toast.error(`[${tab}]   ›   ${resourceSaveName} version deletion failed. Please try again.`, toastOptions.message);
                }
            } catch (error) {
                // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
            } finally {
            }
        };

    /**
     * 
     * @param matchedToken 
     * @param regionCode 
     * @param authUserIndex 
     * @param tab 
     * @param items 
     * @param cmd 
     * 
     * tofu 명령어를 실행하는 API 호출 템플릿
     */
    const execTofuCmdFetchApi = async (
        matchedToken: Token,
        regionCode: string,
        authUserIndex: string,
        tab: string,
        items: any[],
        cmd: string
    ) => {
        try {
            tofuCmdRef.current = cmd;
            await execTofuCmdTask1 (
                matchedToken,
                regionCode,
                authUserIndex,
                tab,
                items,
                cmd
            );
        } catch (error) {
            // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
        } finally {
            setIsLoading(false);
        }
    };

        const execTofuCmdTask1 = async (
            matchedToken: Token,
            regionCode: string,
            authUserIndex: string,
            tab: string,
            items: any[],
            cmd: string
        ) => {
            try {
                const config = resolveResourceApiConfig(tab);
                
                const response1 = await fetch(`https://${config.fetchDomain}/api/v1/request/aws-resources/issue-unique-id/${config.fetchUrl}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-XSRF-TOKEN': config.csrf
                    },
                    body: JSON.stringify({
                        'token': matchedToken
                    }),
                    credentials: 'include'
                })

                if (response1.ok) {
                    const data = await response1.json();
                    console.log('data: ', data)
                    emitterUniqueIdRef.current = data.result;                    
                    if (emitterUniqueIdRef.current) {
                        connectStream(config.fetchDomain, emitterUniqueIdRef.current);
                    }
                } else {
                    console.log(`유니크 아이디를 발급받지 못했습니다.`);
                }

                const response2 = await fetch(`https://${config.fetchDomain}/api/v1/request/aws-resources/exec-tofu-${cmd}/${config.fetchUrl}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-XSRF-TOKEN': config.csrf
                    },
                    body: JSON.stringify({
                        'token': matchedToken,
                        'region_code': regionCode,
                        'auth_user_index': authUserIndex,
                        'draft_version': items,
                        'unique_id': emitterUniqueIdRef.current,
                        'operation': cmd
                    }),
                    credentials: 'include'
                })

                if (response2.ok) {
                    const data = await response2.json();
                    console.log('data: ', data)
                } else {
                    const data = await response2.json();
                    console.log(data);
                    toast.error('An error occurred. Please use the refresh button in the sidebar and try again 😊', toastOptions.message);
                    handleCloseLogViewer();
                }

            } catch (error) {
                // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
            } finally {
            }
        };

    /**
     * 
     * @param matchedToken 
     * @param regionCode 
     * @param authUserIndex 
     * @param tab 
     * 
     * Aws Draft Version Data 를 가져오는 API 호출 템플릿
     */
    const loadDraftVersionFetchApi = async (
        matchedToken: Token,
        regionCode: string,
        authUserIndex: string,
        tab: string
    ) => {
        try {
            await loadDraftVersionTask1 (
                matchedToken,
                regionCode,
                authUserIndex,
                tab
            );
        } catch (error) {
            // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
        } finally {
            setIsLoading(false);
        }
    };

        const loadDraftVersionTask1 = async (
            matchedToken: Token,
            regionCode: string,
            authUserIndex: string,
            tab: string
        ) => {
            try {
                const config = resolveResourceApiConfig(tab);
                const [
                    response1
                ] = await Promise.all([
                    // response1
                    fetch(`https://${config.fetchDomain}/api/v1/request/aws-resources/load-draft-version/${config.fetchUrl}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'X-XSRF-TOKEN': config.csrf
                        },
                        body: JSON.stringify({
                            'token': matchedToken,
                            'region_code': regionCode,
                            'auth_user_index': authUserIndex
                        }),
                        credentials: 'include'
                    })
                ]);
                if (response1.ok) {
                    const data = await response1.json()
                    console.log('data: ', data)
                    const groupedByResourceSaveName = data.result.reduce((acc: any, item:any) => {
                        const key = item.resource_save_name;
                    
                        if (!acc[key]) {
                            acc[key] = [];
                        }
                    
                        acc[key].push(item);
                        return acc;
                    }, {} as Record<string, any[]>);

                    setDraftVersion(groupedByResourceSaveName);
                    toast.success(`data has been successfully loaded.`, toastOptions.message);
                } else {
                    const data = await response1.json()
                    console.log(data)
                    toast.error(`Failed to load data. Please try again.`, toastOptions.message);
                    setDraftVersion({});
                    setTab('');
                }
            } catch (error) {
                // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
            } finally {
            }
        };

    /**
     * 
     * @param matchedToken 
     * @param regionCode 
     * @param authUserIndex 
     * @param tab 
     * @param resourceSaveName 
     * @param resource 
     * 
     * Aws Resource Data 를 저장하는 API 호출 템플릿
     */
    const saveResourceFetchApi = async (
        matchedToken: Token,
        regionCode: string,
        authUserIndex: string,
        tab: string,
        resourceSaveName: string,
        resource: Record<string, any> | null
    ) => {
        try {

            console.log("matchedToken: ", matchedToken)
            console.log("regionCode: ", regionCode)
            console.log("authUserIndex: ", authUserIndex)
            console.log("tab: ", tab)
            console.log("resourceSaveName: ", resourceSaveName)
            console.log("resource: ", resource)

            await saveResourceTask1 (
                matchedToken,
                regionCode,
                authUserIndex,
                tab,
                resourceSaveName,
                resource
            );
        } catch (error) {
            // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
        } finally {
            setIsLoading(false);
        }
    };

        const saveResourceTask1 = async (
            matchedToken: Token,
            regionCode: string,
            authUserIndex: string,
            tab: string,
            resourceSaveName: string,
            resource: Record<string, any> | null
        ) => {
            try {
                const config = resolveResourceApiConfig(tab);
                const [
                    response1
                ] = await Promise.all([
                    // response1
                    fetch(`https://${config.fetchDomain}/api/v1/request/aws-resources/save-resource/${config.fetchUrl}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'X-XSRF-TOKEN': config.csrf
                        },
                        body: JSON.stringify({
                            'token': matchedToken,
                            'region_code': regionCode,
                            'auth_user_index': authUserIndex,
                            'resource_save_name': resourceSaveName,
                            'resource': resource
                        }),
                        credentials: 'include'
                    })
                ]);
                if (response1.ok) {
                    const data = await response1.json()
                    console.log('data: ', data)
                    setShowSaveModal(false);
                    toast.success(`Data has been successfully saved.`, toastOptions.message);
                } else {
                    const data = await response1.json()
                    console.log(data);
                    if (data.result === 'exists_resource_save_name_result_exists') {
                        toast.error(`Name already exists. Please try again with a different name.`, toastOptions.message);
                    } else {
                        toast.error(`Failed to save data. Please try again.`, toastOptions.message);
                    }
                }
            } catch (error) {
                // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
            } finally {
            }
        };

    /**
     * 
     * @param matchedToken 
     * @param regionCode 
     * @param authUserIndex 
     * @param tab 
     * 
     * Aws Resource Data 를 가져오는 API 호출 템플릿
     */
    const loadResourceFetchApi = async (
        matchedToken: Token,
        regionCode: string,
        authUserIndex: string,
        tab: string,
        isManualRefresh: boolean
    ) => {
        try {
            await loadResourceTask1 (
                matchedToken,
                regionCode,
                authUserIndex,
                tab,
                isManualRefresh
            );
        } catch (error) {
            // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
        } finally {
            setIsLoading(false);
        }
    };

        const loadResourceTask1 = async (
            matchedToken: Token,
            regionCode: string,
            authUserIndex: string,
            tab: string,
            isManualRefresh: boolean
        ) => {
            try {
                const config = resolveResourceApiConfig(tab);
                const [
                    response1
                ] = await Promise.all([
                    // response1
                    fetch(`https://${config.fetchDomain}/api/v1/request/aws-resources/load-resource/${config.fetchUrl}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'X-XSRF-TOKEN': config.csrf
                        },
                        body: JSON.stringify({
                            'token': matchedToken,
                            'region_code': regionCode,
                            'auth_user_index': authUserIndex
                        }),
                        credentials: 'include'
                    })
                ]);
                if (response1.ok) {
                    const data = await response1.json();
                    if (isManualRefresh) {
                        setRefreshResource((prev) => ({
                            ...prev,
                            [tab]: data.result
                        }));
                    } else {
                        setResource({ [tab]: data.result });
                    }
                    toast.success(`data has been successfully loaded.`, toastOptions.message);
                } else {
                    const data = await response1.json();
                    const message = typeof data?.result === 'string' ? data.result.split(' ').pop() : null;
                    if (message === 'python_load_resource_process_exit_value') {
                        toast.error('credentials have expired. Please complete the authentication process.', toastOptions.message);
                    } else {
                        toast.error('Failed to load data. Please try again.', toastOptions.message);
                    }

                    if (!isManualRefresh) {
                        setResource(null); 
                        setTab('');
                    }
                }
            } catch (error) {
                // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
            } finally {
            }
        };

    /**
     * 
     * @param fetchDomain 
     * @param fetchUrl 
     * @param accountId 
     * 
     * sts 토큰을 삭제하는 API 호출 템플릿
     */
    const deleteTokenFetchApi = async (
        fetchDomain: string,
        fetchUrl: string,
        accountId: string
    ) => {
        try {
            await deleteTokenTask1 (
                fetchDomain,
                fetchUrl,
                accountId
            );
        } catch (error) {
            // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
        } finally {
            setIsLoading(false);
        }
    };

        const deleteTokenTask1 = async (
            fetchDomain: string,
            fetchUrl: string,
            accountId: string
        ) => {
            try {
                const [
                    response1
                ] = await Promise.all([
                    // response1
                    fetch(`https://${fetchDomain}${fetchUrl}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'X-XSRF-TOKEN': awsCloudStsCsrfToken
                        },
                        body: JSON.stringify({
                            "account_id": accountId
                        }),
                        credentials: 'include'
                    })
                ]);
                if (response1.ok) {
                    toast.success(`🎉 ${accountId.split(',')[0]} has been successfully deleted.`, toastOptions.message);
                } else {
                    toast.error(`${accountId.split(',')[0]} Failed to delete account. Please try again.`, toastOptions.message);
                }
            } catch (error) {
                // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
            } finally {
            }
        };

    /**
     * 
     * @param fetchDomain 
     * @param fetchUrl 
     * @param tokens 
     * 
     * 전체 계정 유효성 검사를 실행하는 API 호출 템플릿 (병렬 처리)
     */
    const autoClearFetchApi = async (
        fetchDomain: string,
        fetchUrl: string,
        tokens: Token[]
    ) => {
        try {
            if (tokens.length === 0) {
                toast.error(`🎉 계정이 없습니다. 계정을 추가해주세요.`, toastOptions.message);
                return;
            }
            let responses: Response[] = [];
            if (tokens.length >= 2) {
                responses = await Promise.all(
                    tokens.map(
                        (object) => {
                            return autoClearTask1(fetchDomain, fetchUrl, object);
                        }
                    )
                );
            } else {
                const response = await autoClearTask1(fetchDomain, fetchUrl, tokens[0]);
                responses.push(response);
            }
            const allSuccess = responses.every((res) => { return res.ok; });
            if (allSuccess) {
                toast.success(`🎉 The validation of all accounts has been completed.`, toastOptions.message);
            } else {
                toast.error(`🎉 The validation of all accounts has failed. Please try again.`, toastOptions.message);
            }
        } catch (error) {
            // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
        } finally {
            setIsLoading(false);
        }
    };

        const autoClearTask1 = async (
            fetchDomain: string,
            fetchUrl: string,
            token: Token
        ): Promise<Response> => {
            try {
                return await fetch(`https://${fetchDomain}${fetchUrl}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-XSRF-TOKEN': awsCloudStsCsrfToken
                    },
                    body: JSON.stringify({
                        "account_id": token.account_id,
                        "alias": token.alias,
                        "role_name": token.role_name,
                        "auth_email_id": token.auth_email_id,
                        "aws_access_key": token.aws_access_key,
                        "aws_secret_accessKey": token.aws_secret_access_key,
                        "aws_session_token": token.aws_session_token,
                        "created_at": token.created_at,
                        "updated_at": token.updated_at
                    }),
                    credentials: 'include'
                });
            } catch (error) {
                // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
                throw new Error('Request failed');
            } finally {
            }
        };

    /**
     * 
     * @param fetchDomain 
     * @param fetchUrl 
     * @param email 
     * 
     * aws sts token 리스트를 가져오는 API 호출 템플릿
     */
    const loadStsTokensFetchApi = async (
        fetchDomain: string,
        fetchUrl: string,
        email: string
    ) => {
        try {
            await loadStsTokensTask1 (
                fetchDomain,
                fetchUrl,
                email
            );
        } catch (error) {
            // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
        } finally {
            setIsLoading(false);
        }
    };

        const loadStsTokensTask1 = async (
            fetchDomain: string,
            fetchUrl: string,
            email: string
        ) => {
            try {
                const [
                    response1
                ] = await Promise.all([
                    // response1
                    fetch(`https://${fetchDomain}${fetchUrl}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'X-XSRF-TOKEN': awsCloudStsCsrfToken
                        },
                        body: JSON.stringify({
                            "auth_email_id": email
                        }),
                        credentials: 'include'
                    })
                ]);
                if (response1.ok) {
                    return response1.json()
                    .then((data) => {
                        setTokens(data.AwsAccountList);
                    })
                } else if (response1.status === 500) {
                    console.log(`임시 자격 증명이 존재하지 않습니다.`);
                    setTokens([]);
                } else {
                    setTokens([]);
                }
            } catch (error) {
                // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
            } finally {
            }
        };

    /**
     * 
     * @param fetchDomain 
     * @param fetchUrl 
     * @param email 
     * @param accessKey 
     * @param secretKey 
     * @param sessionToken 
     * 
     * aws sts token 등록 API 호출 템플릿
     */
    const addStsTokenFetchApi = async (
        fetchDomain: string,
        fetchUrl: string,
        email: string,
        accessKey: string,
        secretKey: string,
        sessionToken: string
    ) => {
        try {
            await addStsTokenTask1 (
                fetchDomain,
                fetchUrl,
                email,
                accessKey,
                secretKey,
                sessionToken
            );
        } catch (error) {
            // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
        } finally {
            setIsLoading(false);
        }
    };

        const addStsTokenTask1 = async (
            fetchDomain: string,
            fetchUrl: string,
            email: string,
            accessKey: string,
            secretKey: string,
            sessionToken: string
        ) => {
            try {
                const [
                    response1
                ] = await Promise.all([
                    // response1
                    fetch(`https://${fetchDomain}${fetchUrl}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'X-XSRF-TOKEN': awsCloudStsCsrfToken
                        },
                        body: JSON.stringify({
                            "auth_email_id": email,
                            "aws_access_key": accessKey,
                            "aws_secret_access_key": secretKey,
                            "aws_session_token": sessionToken
                        }),
                        credentials: 'include'
                    })
                ]);
                if (response1.ok) {
                    toast.success(`🎉 The token has been successfully submitted.`, toastOptions.message);
                } else if (
                    response1.status === 401 ||
                    response1.status === 403 ||
                    response1.status === 500
                ) {
                    toast.error(`The token is invalid. Please try again.`, toastOptions.message);
                }
            } catch (error) {
                // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
            } finally {
            }
        };

    /**
     * 
     * @param fetchDomain 
     * @param fetchUrl 
     * @param email 
     * @param password 
     * 
     * 로그인 API 호출 템플릿
     */
    const loginFetchApi = async (
        fetchDomain: string,
        fetchUrl: string,
        email: string,
        password: string
    ) => {
        try {
            await loginTask1 (
                fetchDomain,
                fetchUrl,
                email,
                password
            );
        } catch (error) {
            // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
        } finally {
            setIsLoading(false);
        }
    };

        const loginTask1 = async (
            fetchDomain: string,
            fetchUrl: string,
            email: string,
            password: string
        ) => {
            try {
                const [
                    response1
                ] = await Promise.all([
                    // response1
                    fetch(`https://${fetchDomain}${fetchUrl}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            "email": email,
                            "password": password
                        }),
                        credentials: 'include'
                    })
                ]);
                if (response1.ok) {
                    const data = await response1.json();
                    console.log('data: ', data)
                    if (data.isLoggedIn) {
                        authUserIndexRef.current = data.userIndex;
                        authSetEmail(data.email);
                        authIsAdminRef.current = data.isAdmin;
                        authIsEnabledRef.current = data.isEnabled;
                        isLoggedInRef.current = true;
                        handleLoginSuccess(10 * 60 * 1000 + 500);
                        navigate(from, { replace: true }); 
                        setTimeout(() => {
                            toast.success('🎉 Login was successful! Please enjoy using the service :)', toastOptions.message);
                        }, 100);

                        /** 로그인 시 CSRF 토큰 호출 api */

                        csrfTokenFetchApi(
                            'java-sts.opentofu.click:2443',
                            '/api/v1/auth/csrf-token'
                        );
                        csrfTokenFetchApi (
                            'java-vpc.opentofu.click:1024',
                            '/api/v1/auth/csrf-token'
                        );
                        csrfTokenFetchApi (
                            'java-subnet.opentofu.click:1025',
                            '/api/v1/auth/csrf-token'
                        );
                        csrfTokenFetchApi (
                            'java-route.opentofu.click:1026',
                            '/api/v1/auth/csrf-token'
                        );
                        csrfTokenFetchApi (
                            'java-nat-gateway.opentofu.click:1027',
                            '/api/v1/auth/csrf-token'
                        );
                        csrfTokenFetchApi (
                            'java-ec2-transit-gateway.opentofu.click:1028',
                            '/api/v1/auth/csrf-token'
                        );
                        csrfTokenFetchApi (
                            'java-ec2-transit-gateway-vpc-attachment.opentofu.click:1029',
                            '/api/v1/auth/csrf-token'
                        );
                        csrfTokenFetchApi (
                            'java-vpn-connection.opentofu.click:1030',
                            '/api/v1/auth/csrf-token'
                        );
                        csrfTokenFetchApi (
                            'java-vpc-endpoint.opentofu.click:1031',
                            '/api/v1/auth/csrf-token'
                        );
                        csrfTokenFetchApi (
                            'java-security-group-rule.opentofu.click:1032',
                            '/api/v1/auth/csrf-token'
                        );
                        csrfTokenFetchApi (
                            'java-globalaccelerator-accelerator.opentofu.click:1033',
                            '/api/v1/auth/csrf-token'
                        );
                        csrfTokenFetchApi (
                            'java-globalaccelerator-endpoint-group.opentofu.click:1034',
                            '/api/v1/auth/csrf-token'
                        );
                        csrfTokenFetchApi (
                            'java-route-table.opentofu.click:3000',
                            '/api/v1/auth/csrf-token'
                        );
                        csrfTokenFetchApi (
                            'java-vpc-peering-connection.opentofu.click:2999',
                            '/api/v1/auth/csrf-token'
                        );
                        csrfTokenFetchApi (
                            'java-eip.opentofu.click:2998',
                            '/api/v1/auth/csrf-token'
                        );
                        csrfTokenFetchApi (
                            'java-vpc-ipam-pool.opentofu.click:2997',
                            '/api/v1/auth/csrf-token'
                        );
                        csrfTokenFetchApi (
                            'java-security-group.opentofu.click:2996',
                            '/api/v1/auth/csrf-token'
                        );
                        csrfTokenFetchApi (
                            'java-s3-bucket.opentofu.click:2995',
                            '/api/v1/auth/csrf-token'
                        );
                        csrfTokenFetchApi (
                            'java-ec2-managed-prefix-list.opentofu.click:2994',
                            '/api/v1/auth/csrf-token'
                        );
                        
                    }
                } else {
                    const data = await response1.json();
                    console.log('data: ', data)
                    if (!data.isEmail) {
                        toast.error(`The email address does not exist. Please try again.`, toastOptions.message);
                    } else if (!data.isPassword) {
                        toast.error(`The password does not match. Please try again.`, toastOptions.message);
                    } else if (!data.isLoggedIn) {
                        toast.error(`The login attempt failed. Please try again.`, toastOptions.message);
                    }
                }
            } catch (error) {
                // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
            } finally {
            }
        };

    /**
     * 
     * @param fetchDomain 
     * @param fetchUrl 
     * @param email 
     * 
     * 이메일 인증 코드를 전송하고 인증 코드를 반환하는 API 호출 템플릿
     */
    const validationCodeFetchApi = async (
        fetchDomain: string,
        fetchUrl: string,
        email: string
    ) => {
        try {
            await validationCodeTask1 (
                fetchDomain,
                fetchUrl,
                email
            );
        } catch (error) {
            setEmailCodeTimerActive(false)
            toast.error(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`, toastOptions.message);
        } finally {
            setIsLoading(false);
        }
    };

        const validationCodeTask1 = async (
            fetchDomain: string,
            fetchUrl: string,
            email: string
        ) => {
            try {
                const [
                    response1
                ] = await Promise.all([
                    // response1
                    fetch(`https://${fetchDomain}${fetchUrl}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            "email": email
                        }),
                        // credentials: 'include'
                    })
                ]);
                if (response1.ok) {
                    setEmailCodeTimerActive(true)
                    const data = await response1.json();
                    console.log('data: ', data)
                    setEmailVerificationCode(data.validationCode);
                    toast.success(`The verification email has been sent to ${email}.`, toastOptions.message);
                } else if (response1.status === 500) {
                    const data = await response1.json();
                    console.log('data: ', data)
                    toast.error("Please try again. The email address format is invalid.", toastOptions.message);
                } else {
                    toast.error("Please try again. Please resend the verification code.", toastOptions.message);
                }
            } catch (error) {
                setEmailCodeTimerActive(false)
                toast.error(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`, toastOptions.message);
            } finally {
            }
        };

    /**
     * 
     * @param csrfToken 
     * @param fetchDomain 
     * @param fetchUrl 
     * @param email 
     * @param password 
     * 
     * 회원 가입 API 호출 템플릿
     */
    const signupFetchApi = async (
        fetchDomain: string,
        fetchUrl: string,
        email: string,
        password: string
    ) => {
        try {
            await signupTask1 (
                fetchDomain,
                fetchUrl,
                email,
                password
            );
        } catch (error) {
            toast.error(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`, toastOptions.message);
        } finally {
            setIsLoading(false);
        }
    };

        const signupTask1 = async (
            fetchDomain: string,
            fetchUrl: string,
            email: string,
            password: string
        ) => {
            try {
                const [
                    response1
                ] = await Promise.all([
                    // response1
                    fetch(`https://${fetchDomain}${fetchUrl}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            "email": email,
                            "password": password
                        }),
                        // credentials: 'include'
                    })
                ]);
                if (response1.ok) {
                    const data = await response1.json();
                    console.log('data: ', data)
                    if (data.isRegistered) {
                        toast.success(`🎉 ${email.split('@')[0]}, your registration has been successfully completed.`, toastOptions.message);
                        navigate('/login');
                        authSetEmail(authEmail.split('@')[0]);
                    }
                } else {
                    const data = await response1.json();
                    console.log('data: ', data)
                    if (data.isEmail) {
                        toast.error(`Registration failed. Please try again.`, toastOptions.message);
                    }
                }
            } catch (error) {
                // toast.error(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
            } finally {
            }
        };

    // console.log("ApiContext 렌더링됨");
    return (
        <ApiContext.Provider value={{
            signupFetchApi,
            validationCodeFetchApi,
            loginFetchApi,
            addStsTokenFetchApi,
            loadStsTokensFetchApi,
            autoClearFetchApi,
            deleteTokenFetchApi,
            loadResourceFetchApi,
            saveResourceFetchApi,
            loadDraftVersionFetchApi,
            execTofuCmdFetchApi,
            draftDeleteFetchApi,
            duplicateDraftFetchApi,

            emailVerificationCode,
            setEmailVerificationCode
        }}>
            {children}
        </ApiContext.Provider>
    );
};

export default ApiContext;