=begin




5. [프론트] ⇢ 파라미터 타입을 종류대로 구분하여, 한 타입씩 작업하면 속력이 개선한다. ⭐




START - 컨플루언스 아래 파라미터 추가 작성한다.



        » (ChatGPT) 🏷️ form-comment


            Network
            Security
            DNS
            Service
            Advanced

            (아코디언 분류) [🔗 6.4]
            
                ✨ 이 파라미터는 어느 아코디언에 분류하면 좋을까?

            (툴팁 헬퍼텍스트)

                ✨ 이 설명에 대한 문장을 두 문장으로 나눠서, 첫 번째 문장은 중요한 내용으로, 두 번째 문장은 덜 중요한 문장으로 영어로 포멀하게 줄래? (Primary/Secondary)



ip_address_type (string)
region (string)
resource_configuration_arn (string)
service_name (string)
service_network_arn (string)
service_region (string)
vpc_endpoint_type (string)
vpc_id (string)
dns_record_ip_type (string □)


✝︎ (string) 🏷️ form-string

    (마킹 값 치환)

        {{__스네이크케이스_파라미터명__}}
        {{__메인설명__}}
        {{__툴팁__}}

    (템플릿 코드)

        <Tooltip title="{{__툴팁__}}" slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
            <Box display="flex" alignItems="center">
                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                    {{__스네이크케이스_파라미터명__}}
                </Box>
                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
            </Box>
        </Tooltip>
            
        <ControlledTextField
            name='{{__스네이크케이스_파라미터명__}}'
            // label='required'
            label='optional'
            control={control}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === 'Escape') {
                    e.preventDefault();
                    (e.target as HTMLInputElement).blur();
                }
            }}
            helperText="{{__메인설명__}}"
            idPrefix={formId.toString()}
            sx={{
                '& .MuiFormHelperText-root': {
                    marginTop: '10px',
                    marginBottom: '10px',
                    // marginBottom: '20px',
                    fontSize: '0.65rem'
                }
            }}
        />
    
    ✨ 마킹 값을 전체 치환한다.









policy (textarea.json)


    ✝︎ (textarea) 🏷️ form-textarea ⇢ 마킹 값 전체 치환

        (마킹 값 치환)

            {{__스네이크케이스_파라미터명__}}
            {{__툴팁__}}
            {{__메인설명__}}

        (템플릿 코드)

            <Tooltip title="{{__툴팁__}}" slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                <Box display="flex" alignItems="center">
                    <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                        {{__스네이크케이스_파라미터명__}}
                    </Box>
                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                </Box>
            </Tooltip>
                
            <ControlledTextField
                name='{{__스네이크케이스_파라미터명__}}'
                // label='required'
                label='optional'
                control={control}
                multiline={true}
                rows={4}
                onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                        e.preventDefault();
                        (e.target as HTMLInputElement).blur();
                    }
                }}
                helperText="{{__메인설명__}}"
                idPrefix={formId.toString()}
                sx={{
                    '& .MuiInputBase-input': {
                        resize: 'vertical'
                    },
                    '& .MuiFormHelperText-root': {
                        marginTop: '10px',
                        marginBottom: '10px',
                        // marginBottom: '20px',
                        fontSize: '0.65rem'
                    }
                }}
            />

        » (Json 전처리)

            (주석)

                /** Transform into {...}[] format, validate whether the parameter for switchValues is empty, and assign an appropriate value to switchValues. */

            (전처리 코드)

                {{__스네이크케이스_파라미터명__}}: formatJsonForTextarea(formData.{{__스네이크케이스_파라미터명__}}),

            ✨ reconfigure 실행 시 JSON.stringify 변환을 방지한다.

        ✨ 마킹 값을 전체 치환한다.










auto_accept (boolean)
private_dns_enabled (boolean)
private_dns_only_for_inbound_resolver_endpoint (boolean □)


    ✝︎ (boolean) 🏷️ form-boolean

        (마킹 값 치환)

            {{__스네이크케이스_파라미터명__}}
            {{__메인설명__}}
            {{__툴팁__}}

        (템플릿 코드)

            <Tooltip title="{{__툴팁__}}" slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                <Box display="flex" alignItems="center">
                    <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                        {{__스네이크케이스_파라미터명__}}
                    </Box>
                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                </Box>
            </Tooltip>
                
            <ControlledTextField
                name='{{__스네이크케이스_파라미터명__}}'
                // label='required'
                label='optional'
                control={control}
                helperText="{{__메인설명__}}"
                type='switch'
                idPrefix={formId.toString()}
                sx={{
                    '& .MuiFormHelperText-root': {
                        marginTop: '10px',
                        marginBottom: '10px',
                        // marginBottom: '20px',
                        fontSize: '0.65rem'
                    }
                }}
            />

        ✨ 마킹 값을 전체 치환한다.












route_table_ids (string[])
security_group_ids (string[])
subnet_ids (string[])

ipv4 (string[]⧉)
ipv6 (string[]⧉)
subnet_id (string[]⧉)


    ✝︎ (list) 🏷️ form-list

        (마킹 값 치환)

            {{__스네이크케이스_파라미터명__}}
            {{__카멜케이스_파라미터명__}}
            {{__파스칼케이스_파라미터명__}}
            {{__파스칼케이스_아코디언명__}}
            {{__최대허용_추가버튼__}}
            {{__메인설명__}}
            {{__툴팁__}}

        » (ChatGPT)

            (최대허용 추가버튼)

                ✨ 이 파라미터는 최대 몇개까지 입력할 수 있는지 알 수 있을까? 

        (템플릿 코드)

            <Tooltip title="{{__툴팁__}}" slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                <Box display="flex" alignItems="center">
                    <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                        {{__스네이크케이스_파라미터명__}}
                    </Box>
                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                </Box>
            </Tooltip>
                
            {
                {{__카멜케이스_파라미터명__}}Fields.map((field, index) => (
                    <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                        <ControlledTextField
                            name={`{{__스네이크케이스_파라미터명__}}.${index}.key`}
                            label='optional'
                            control={control}
                            onChange={(e) => {
                                {{__카멜케이스_파라미터명__}}InputValuesRef.current[index].key = e.target.value;
                            }}
                            onBlur={() => {
                                const value = {{__카멜케이스_파라미터명__}}InputValuesRef.current[index].key;
                            
                                handleFieldCommit([
                                    { index, name: `{{__스네이크케이스_파라미터명__}}.${index}.key`, value: value || '', setter: set{{__파스칼케이스_파라미터명__}}InputValues, ref: {{__카멜케이스_파라미터명__}}InputValuesRef }
                                ], setValue)
                            }}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText={index === {{__카멜케이스_파라미터명__}}LastIndex ? `{{__메인설명__}} a maximum of {{__최대허용_추가버튼__}} items is allowed. (up to ${{{__최대허용_추가버튼__}} - {{__카멜케이스_파라미터명__}}InputValuesRef.current.length} more items can be added)` : undefined}
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />
                        <Button
                            variant="outlined"
                            color="error"
                            onClick={() => {
                                const activeElement = document.activeElement as HTMLElement | null;
                                    
                                if ({{__카멜케이스_파라미터명__}}Fields.length >= 2) {
                                    {{__카멜케이스_파라미터명__}}Remove(index);
                                        
                                    {{__카멜케이스_파라미터명__}}InputValuesRef.current.splice(index, 1);
                                        
                                    set{{__파스칼케이스_파라미터명__}}InputValues((prev) => {
                                        const newArr = [...prev];
                                        newArr.splice(index, 1);
                                        return newArr;
                                    });
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={{{__카멜케이스_파라미터명__}}Fields.length === 1 || (index === 0 && {{__카멜케이스_파라미터명__}}Fields.length >= 2)}
                            sx={{
                                marginTop: '10px',
                                whiteSpace: 'nowrap',
                                height: 'fit-content',
                                textTransform: 'none'
                            }}
                            >
                                Remove
                        </Button>
                    </Box>  
                ))
            }
                    
            <Button 
                onClick={() => {
                    const activeElement = document.activeElement as HTMLElement | null;
                    if ({{__카멜케이스_파라미터명__}}Fields.length < {{__최대허용_추가버튼__}}) {
                        {{__카멜케이스_파라미터명__}}Append({ key: '', value: '' });
                        
                        {{__카멜케이스_파라미터명__}}InputValuesRef.current.push({ key: '', value: '' });
                            
                        set{{__파스칼케이스_파라미터명__}}InputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                    }
                    setTimeout(() => {
                        if (activeElement) {
                            activeElement.focus();
                        }
                    }, 0);
                }}
                disabled={{{__카멜케이스_파라미터명__}}Fields.length === {{__최대허용_추가버튼__}}}
                sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
            >
                Add
            </Button>

        » (필드 배열 관리)

            (주석)

                /** Declaration section - useFieldArray, LastIndex, useRef, useState, SwitchValues, ConditionalFields */

                /** form-end-usefieldarray */

            (필드 배열 코드) [🔗 6.4]

                const { 
                    fields: {{__카멜케이스_파라미터명__}}Fields,
                    append: {{__카멜케이스_파라미터명__}}Append,
                    remove: {{__카멜케이스_파라미터명__}}Remove
                } = useFieldArray({
                    control,
                    name: '{{__스네이크케이스_파라미터명__}}'
                });
                    
                const {{__카멜케이스_파라미터명__}}LastIndex      = {{__카멜케이스_파라미터명__}}Fields.length - 1;
                const {{__카멜케이스_파라미터명__}}InputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.{{__스네이크케이스_파라미터명__}} || [{ key: '', value: '' }]);
                const [{{__카멜케이스_파라미터명__}}InputValues, set{{__파스칼케이스_파라미터명__}}InputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.{{__스네이크케이스_파라미터명__}} || [{ key: '', value: '' }]);

                // const {{__카멜케이스_파라미터명__}}ConditionalFields = (formData: any) => {
                //     return {{__카멜케이스_파라미터명__}}SwitchValues ? 
                //         [
                //             ...formData.{{__스네이크케이스_파라미터명__}}.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                //                 field: '', name: `{{__스네이크케이스_파라미터명__}}.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: set{{__파스칼케이스_아코디언명__}}AccoIsOpen
                //             }))
                //         ]
                //         :
                //         []
                // }

            » (역직렬화)

                (주석)

                    /** Transform into {...}[] format, validate whether the parameter for switchValues is empty, and assign an appropriate value to switchValues. */

                (역직렬화 코드)

                    {{__스네이크케이스_파라미터명__}}: parseKeyValueParams(formData?.{{__스네이크케이스_파라미터명__}}),

            » (직렬화)

                (주석)

                    /** Transform useFieldArray data and conditionally export values (default or actual values) */

                » (직렬화 코드)

                    ✝︎ (normal)

                        {{__스네이크케이스_파라미터명__}}: filterParams(serializeKeyParams(formData?.{{__스네이크케이스_파라미터명__}})),

                    ✝︎ (zipmap block)

                        {{__스네이크케이스_파라미터명__}}: filterKeepEmpty(serializeKeyParams(formData?.{{__스네이크케이스_파라미터명__}})),

            » (setError)

                (주석)

                    /** Validation Checklist for Conditionally Required Fields Using Falsy Checks */

                (검증 코드)

                    // ...{{__카멜케이스_파라미터명__}}ConditionalFields(formData),

        ✨ 마킹 값을 전체 치환한다.

        🖥️ (동작 테스트)

            ✨ 추가 버튼 제한 기능을 확인한다.
            ✨ 두 번째 요소에 빈 문자열을 저장하여 개발자 도구에서 유지 또는 제거하는지 확인한다.









            











        (UI 폴리싱)
        
            ✨ 아코디언 최하단 입력 폼 스타일은 margin bottom 20px 로 지정한다.

        (테라폼 독점 아이디)

            ✨ 폼 태그 조건부 렌더링을 수정한다.

    ✝︎ (안내글)

        (주석)

            /** Document the arguments that cannot be retrieved in the guidance */

        ✨ boto3 describe api 미지원 응답 필드를 안내한다.
        ✨ note.rb 파일의 안내글 파라미터 목록을 활용한다.
        ✨ ECS Task Definition 을 {{__파스칼케이스_띄어쓰기_AWS제외__}} 로 치환한다.

(다) 
(1) AwsResourceDeletePage.tsx ⇢ 마킹 값 전체 치환

    📁 src
        ⤷ 📁 page
            ⤷ 📄 AwsResourceDeletePage.tsx

    (마킹 값 치환)

        awsVpcEndpoint
        vpc_endpoint
        {{__식별자_라벨__}}
        {{__식별자_스네이크케이스_파라미터명__}}

    » (제거 리소스)

        (주석)

            /** 삭제 대상 리소스 목록 랜더링부 */

        (JSX 엘리먼트)

            tab === 'awsVpcEndpoint' && (
                <>
                    <td>{String(filteredResourceItems.findIndex(i => i.vpc_endpoint_id === item.vpc_endpoint_id) + 1).padStart(3, '0')}</td>
                    <td>{item.tags?.Name || ''}</td>
                    <td>{{__식별자_라벨__}}: {item.{{__식별자_스네이크케이스_파라미터명__}} || ''}</td>
                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                </>
            )

    » (제거 예정 리소스)

        (주석)
                    
            /** 삭제 예정 리소스 목록 랜더링부 */
                    
        (JSX 엘리먼트)

            tab === 'awsVpcEndpoint' && (
                <>
                    <td>{item.tags?.Name || ''}</td>
                    <td>{{__식별자_라벨__}}: {item.{{__식별자_스네이크케이스_파라미터명__}} || ''}</td>
                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                </>
            )

    » (객체 리터럴 매핑)

        (주석)

            /** Declaration using module_id based on the selected tab */

        (매핑 코드)
                    
            awsVpcEndpoint: 'vpc_endpoint_id'

    ✨ 마킹 값을 전체 치환한다.

(라)
(1) AwsDraftVersionPage.tsx ⇢ 마킹 값 전체 치환

    📁 src
        ⤷ 📁 page
            ⤷ 📄 AwsDraftVersionPage.tsx

    (마킹 값 치환)

        awsVpcEndpoint
        vpc_endpoint
        {{__제외대상_스네이크케이스_파라미터명__}}

    » (조건부 ID 렌더링)

        (주석)

            /** The section where the ID parameter changes depending on the selected tab */

        (조건부 코드)

            tab === 'awsVpcEndpoint' ? item.vpc_endpoint_id
                    
    » (페이로드 제외)

        (주석)
                    
            /** Parameters that do not need to be exposed to the user */

        (조건부 코드)

            tab === 'awsVpcEndpoint' ? [
                '{{__제외대상_스네이크케이스_파라미터명__}}',
            ]

    ✨ 마킹 값을 전체 치환한다.

4.4 전체 기능 테스트.

✝︎ 사전 준비 작업

✨ 백엔드 workspace 폴더 정리 코드를 주석 처리한다. [🔗 6.5]

✝︎ 테스트 순서

(가). 필수 값 검증.
(나). 전체 기능 점검.
(다). 전체 엔티티 배포.
(라). 컬럼 복사 점검.

✝︎ 노하우
(가) 
(1) 필수 값 검증.

    ✨ 초기 슬라이드 상태에서 저장하여 배포한다.
    ✨ 엔티티를 정리한다.

    (레코드 저장 이름)

        create-ready-1

    » (타입 별 검증 코드)

        ✝︎ (string)

            (마킹 값 치환)

                {{__스네이크케이스_파라미터명__}}
                {{__파스칼케이스_아코디언명__}}

            (주석)

                /** Validation Checklist for Required Fields Using Falsy Value Checks */

            (검증 코드)

                { field: formData.{{__스네이크케이스_파라미터명__}}, name: '{{__스네이크케이스_파라미터명__}}', type: 'manual', message: 'value is required.', accoSetter: set{{__파스칼케이스_아코디언명__}}AccoIsOpen },

            (라벨 코드)

                ✨ ControlledTextField 에서 label = 'required' 로 지정한다.

        ✝︎ (string) ⇢ 한 파라미터 필수 지정

            (마킹 값 치환)

                {{__카멜케이스_파라미터명_가__}}
                {{__스네이크케이스_파라미터명_가__}}
                {{__아코디언명_가__}}
                {{__파스칼케이스_파라미터명_나__}}
                {{__스네이크케이스_파라미터명_나__}}
                {{__아코디언명_나__}}
                {{__파스칼케이스_파라미터명_다__}}
                {{__스네이크케이스_파라미터명_다__}}
                {{__아코디언명_다__}}

            (주석)

                /** Declaration of conditional validation fields for interdependent parameters: ConditionalFields (Logic) */

            (검증 코드)

                const {{__카멜케이스_파라미터명_가__}}{{__파스칼케이스_파라미터명_나__}}{{__파스칼케이스_파라미터명_다__}}ConditionalFields = (formData: any) => {

                    if (formData.{{__스네이크케이스_파라미터명_가__}}.trim() === '' && formData.{{__스네이크케이스_파라미터명_나__}}.trim() === '' && formData.{{__스네이크케이스_파라미터명_다__}}.trim() === '') {
                        return [
                            { field: '', name: '{{__스네이크케이스_파라미터명_가__}}', type: 'manual', message: 'One of {{__스네이크케이스_파라미터명_가__}}, {{__스네이크케이스_파라미터명_나__}}, or {{__스네이크케이스_파라미터명_다__}} must be specified.', accoSetter: set{{__아코디언명_가__}}AccoIsOpen },
                            { field: '', name: '{{__스네이크케이스_파라미터명_나__}}', type: 'manual', message: 'One of {{__스네이크케이스_파라미터명_가__}}, {{__스네이크케이스_파라미터명_나__}}, or {{__스네이크케이스_파라미터명_다__}} must be specified.', accoSetter: set{{__아코디언명_나__}}AccoIsOpen },
                            { field: '', name: '{{__스네이크케이스_파라미터명_다__}}', type: 'manual', message: 'One of {{__스네이크케이스_파라미터명_가__}}, {{__스네이크케이스_파라미터명_나__}}, or {{__스네이크케이스_파라미터명_다__}} must be specified.', accoSetter: set{{__아코디언명_다__}}AccoIsOpen }
                        ]
                    }
                    return [];
                }

            (스프레드 연산자 주석)

                /** Declaration of conditional validation fields for interdependent parameters: ConditionalFields (Configuration) */

            (스프레드 연산자 코드)

                ...{{__카멜케이스_파라미터명_가__}}{{__파스칼케이스_파라미터명_나__}}{{__파스칼케이스_파라미터명_다__}}ConditionalFields(formData),

            ✨ 마킹 값을 전체 치환한다.

        ✝︎ (string[])

            (주석)

                /** Declaration section - useFieldArray, LastIndex, useRef, useState, SwitchValues, ConditionalFields */

                /** form-end-usefieldarray */

                ✨ SwitchValues 삼항 연산자를 제거한다.

            (주석)

                /** Validation Checklist for Conditionally Required Fields Using Falsy Checks */

                ✨ ConditionalFields 주석을 해제한다.

(나)
(1) 전체 기능 점검.

    » (베이스라인 데이터 수집)

        📁 terraform_module
            ⤷ 📁 module_name

        (커맨드)

            tofu plan -out plan.bin
            tofu show -json plan.bin > baseline.json

    » (엔티티 검증)

        ✝︎ (엔티티 배포)

            📁 terraform_module
                ⤷ 📁 module_name
                    ⤷ 📄 config.yaml

            (레코드 이름)

                aws-deploy-001

            (정규화 커맨드)

                yq '.context | map_values([.[0]])' config.yaml
                yq '.context | map_values([.[1]])' config.yaml
                yq '.context | map_values([.[2]])' config.yaml
                yq '.context | map_values([.[3]])' config.yaml

            ✨ config.yaml 에 정의한 엔티티를 플랫폼에서 배포한다.

        ✝︎ (엔티티 비교 데이터 수집)

            📁 workspace
                ⤷ 📁 user_name
                    ⤷ 📁 최신배포시간
                        ⤷ 📁 tofu_module
                            ⤷ 📁 module_name

            (커맨드)

                tofu show -json terraform.tfstate > entity.json

        ✝︎ (엔티티 정리) ⇢ describe 이후 정리 ⭐

            ✨ 플랫폼에서 엔티티를 정리한다.

        ✝︎ (비교 검증)

            (비교 도구)

                https://magickit.net/

            ✨ "values": 로 엔티티를 찾는다.
            ✨ baseline 데이터를 기준으로 비교하면 속도가 개선한다.

        ✝︎ (Json 페이로드 검증)

            ✨ Json 페이로드에서 매핑 검증한다.

    » (reconfigure 검증)

        (원본 레코드)

            aws-deploy-001

        (레코드 이름)

            aws-deploy-001-reconfigure

        ✨ reconfigure 로 레코드를 저장하여 배포한다.
        ✨ Json 페이로드의 엔티티 아이디 create-only-* 를 확인한다.

        ✝︎ (엔티티 비교 데이터 수집)

            📁 workspace
                ⤷ 📁 user_name
                    ⤷ 📁 최신배포시간
                        ⤷ 📁 tofu_module
                            ⤷ 📁 module_name

            (커맨드)

                tofu show -json terraform.tfstate > reconfigure.json

        ✝︎ (엔티티 정리)

            ✨ 플랫폼에서 엔티티를 정리한다.

        ✝︎ (비교 검증)

            (비교 도구)

                https://magickit.net/

            ✨ "values": 로 엔티티를 찾는다.
            ✨ baseline 데이터를 기준으로 비교하면 속도가 개선한다.

    » (describe api 점검) ⇢ nochanges 검증

        (레코드 이름)

            aws-deploy-001-describe

        ✨ aws-deploy-001 레코드 배포를 진행한다.
        ✨ 플랫폼에서 배포를 진행한다.

        ✝︎ (엔티티 비교 데이터 수집)

            📁 workspace
                ⤷ 📁 user_name
                    ⤷ 📁 최신배포시간
                        ⤷ 📁 tofu_module
                            ⤷ 📁 module_name

            (커맨드)

                tofu show -json terraform.tfstate > describe.json

        (엔티티 정리)

            ✨ 플랫폼에서 엔티티를 정리한다.

        ✝︎ (비교 검증)

            (비교 도구)

                https://magickit.net/

            ✨ "values": 로 엔티티를 찾는다.
            ✨ baseline 데이터를 기준으로 비교하면 속도가 개선한다.

        (안내글)

            ✨ 차이가 발생한 파라미터를 지정한다. 


    
=end