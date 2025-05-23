import React from 'react';

import { AwsColumnProviderProps, AwsColumnContextType } from '../types/context/AwsColumnContext'

export const AwsColumnContext = React.createContext<AwsColumnContextType>({
    awsLbListenerRuleColumns: []
});

export const AwsColumnProvider = ({ children }: AwsColumnProviderProps) => {

    const awsLbListenerRuleColumns = [
        'name',
        'listener_arn',
        'priority',
        'type',
        'order',
        'target_group_arn',
        '(authenticate_cognito)<br/>authentication_request_extra_params',
        '(authenticate_cognito)<br/>on_unauthenticated_request',
        '(authenticate_cognito)<br/>scope',
        '(authenticate_cognito)<br/>session_cookie_name',
        '(authenticate_cognito)<br/>session_timeout',
        'user_pool_arn',
        'user_pool_client_id',
        'user_pool_domain',
        '(authenticate_oidc)<br/>authentication_request_extra_params',
        'authorization_endpoint',
        'client_id',
        'client_secret',
        'issuer',
        '(authenticate_oidc)<br/>on_unauthenticated_request',
        '(authenticate_oidc)<br/>scope',
        '(authenticate_oidc)<br/>session_cookie_name',
        '(authenticate_oidc)<br/>session_timeout',
        'token_endpoint',
        'user_info_endpoint',
        'content_type',
        'message_body',
        '(fixed_response)<br/>status_code',
        'duration',
        'enabled',
        'arn',
        'weight',
        'host',
        'path',
        'port',
        'protocol',
        'query',
        '(redirect)<br/>status_code',
        'host_header',
        'http_header_name',
        'http_header',
        'http_request_method',
        'path_pattern',
        'query_string',
        'source_ip',
        'tags'
    ];

    // console.log("AwsColumnContext 렌더링됨");
    return (
        <AwsColumnContext.Provider value={{
            awsLbListenerRuleColumns
        }}> 
            {children} 
        </AwsColumnContext.Provider>
    );
};

export default AwsColumnContext;
