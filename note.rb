=begin



React.useEffect(() => {
    setRefreshResource(null);
}, [selectedAccount, selectedRegion, tab]);



multi-select 

- edit 페이지에서 컴포넌트 최초 랜더링 시 기존 설정 값들이 선택되어 있는지? (init 없이 id 값만 랜더링)
- 위 테스트 진행 시 버튼을 각슬라이드에서 눌러서 None 과 최초 랜더링 값만 존재하는지 확인.
- 서로 다른 값의 리소스를 콘솔에서 만들고 다시 랜더링 이후 할당된 값을 확인한다.
- 리프레시 호출 이후 각 슬라이드에서 동일한 값이 유지되고 name 이 할당하는지 확인.
- 위 테스트 진행 시 버튼을 각슬라이드에서 눌러서 전체 값들이 존재하는지 확인.
- init 에 대해 중복 값 제거 이후 선택값 그대로 남겨져 있는지? (중복된 테스트이므로 지나 감)

컨플루언스에 적용 (모든 컴포넌트에서 useEffect 적용해야 함)


- 전체 기능 테스트 해야 함.. 



<Tooltip title="It applies to GatewayLoadBalancer and Interface endpoints, and Interface-type endpoints require at least one subnet to function." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
    <Box display="flex" alignItems="center">
        <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
            subnet_ids
        </Box>
        <RefreshIcon
            style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
            fontSize="small"
            onClick={() => { handleLoadResource('awsSubnet'); }}
            titleAccess="Refresh resources"
        />
    </Box>
</Tooltip>

<ControlledTextField
    name='subnet_ids'
    // label='required'
    // label='optional'
    control={control}
    type='multi-select'
    helperText='This parameter specifies one or more subnet IDs in which network interfaces for the VPC endpoint are created.'
    idPrefix={formId.toString()}
    onChange={(e) => {
        const value = e.target.value as unknown as string[];
        
        let nextValue: string[];
        
        if (value.length > 1 && value.includes('')) {
            nextValue = value.filter(v => v !== '');
        } else {
            nextValue = value;
        }
        
        setValue('subnet_ids', nextValue, { shouldDirty: true });
    }}
    options={[
        { id: '', name: 'None' },
        ...(resource?.awsSubnet ?? []).map((entity: any) => (
            { id: entity?.subnet_id || '', name: entity?.tags?.Name || 'No Name' }
        ))
    ]}
    sx={{
        '& .MuiFormHelperText-root': {
            marginTop: '10px',
            marginBottom: '10px',
            // marginBottom: '20px',
            fontSize: '0.65rem'
        }
    }}
/>



























============================================




5. [프론트] ⇢ 전체 기능 점검에서 트러블 슈팅을 목표로하면 작업 속력이 개선한다. ⭐


listener_arn

required 




START - 실행
                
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

                                ✨ ControlledTextField 에서 label = 'required' 로 지정한다. ⇢ (='파라미터명' 검색)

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

                        ✝︎ (엔티티 정리) ⇢ describe 검증 이후 정리 ⭐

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

                    » (describe api 점검) ⇢ nochanges 검증 시 다음 모듈로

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

                        (안내글) ⇢ (안내글 렌더링 확인)

                            ✨ 차이가 발생한 파라미터를 지정한다.



    
































=end
