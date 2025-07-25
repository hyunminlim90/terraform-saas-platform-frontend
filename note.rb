=begin





*** lb-listener-rule ***

'name', : id : string
'listener_arn', : string
'priority', : string
'type', : List<string>
'order', : List<string>
'target_group_arn', : string
'(authenticate_cognito) authentication_request_extra_params', List<string>
'(authenticate_cognito) on_unauthenticated_request',  string
'(authenticate_cognito) scope',  string
'(authenticate_cognito) session_cookie_name',  string
'(authenticate_cognito) session_timeout', integer
'user_pool_arn', string
'user_pool_client_id', string 
'user_pool_domain', string
'(authenticate_oidc) authentication_request_extra_params', List<string>
'authorization_endpoint', string
'client_id', string 
'client_secret', string 
'issuer', string 
'(authenticate_oidc) on_unauthenticated_request', string 
'(authenticate_oidc) scope',  string 
'(authenticate_oidc) session_cookie_name', string
'(authenticate_oidc) session_timeout', string 
'token_endpoint', string
'user_info_endpoint', string 
'content_type', string 
'message_body', string 
'(fixed_response) status_code',  string
'duration',  integer
'enabled',  boolean
'arn', List<string>
'weight', List<string>
'host',  string
'path',  string
'port',  string
'protocol',  string
'query',  string
'(redirect) status_code',  string
'host_header',  list<string>
'http_header_name', string
'http_header',  list<string>
'http_request_method',  list<string>
'path_pattern',  list<string>
'query_string',  list<string>
'source_ip', list<string>
'tags'















if (typeInputValuesRef.current.some((item) => item.key === 'authenticate-cognito') && cognitoAuthenticationRequestExtraParamsInputValuesRef.current.some((item) => item.key === '')) {
    setCognitoAccoIsOpen(true);
    cognitoAuthenticationRequestExtraParamsInputValuesRef.current.forEach(({ key }, index) => { if (!key) { 

        setError(`cognito_authentication_request_extra_params.${index}.key`, { type: 'manual', message: 'key 설정은 필수입니다.' });

        // setTimeout(() => {
        //     clearErrors(`cognito_authentication_request_extra_params.${index}.key`);
        // }, 3000);

        // setFocus(`cognito_authentication_request_extra_params.${index}.key`);
    }});
    toast.error('입력값을 다시 확인해주세요.', toastOptions.message);
    return;
}



=end