=begin





5. [프론트] ⇢ 전체 기능 점검에서 트러블 슈팅을 목표로하면 작업 속력이 개선한다. ⭐





                            




    (아코디언 분류) [🔗 6.4] ⇢ 아코디언 목록 남겨두기 ⭐

        Default
            ⤷ security_group_name (string)
            ⤷ name_prefix (string)
            ⤷ description (string)
            ⤷ vpc_id (string) ♻︎

        Ingress
            ⤷ ingress_protocol (string[] ⧉)
            ⤷ ingress_from_port (number[] ⧉)
            ⤷ ingress_to_port (number[] ⧉)
            ⤷ ingress_description (string[] ⧉)
            ⤷ ingress_cidr_blocks (<string[]>[] ⧉)
            ⤷ ingress_ipv6_cidr_blocks (<string[]>[] ⧉)
            ⤷ ingress_prefix_list_ids (<string[]>[] ⧉)
            ⤷ ingress_security_groups (<string[]>[] ⧉) ♻︎
            ⤷ ingress_self (boolean[] ⧉)
            
        Egress
            ⤷ egress_protocol (string[] ⧉)
            ⤷ egress_from_port (number[] ⧉)
            ⤷ egress_to_port (number[] ⧉)
            ⤷ egress_description (string[] ⧉)
            ⤷ egress_cidr_blocks (<string[]>[] ⧉)
            ⤷ egress_ipv6_cidr_blocks (<string[]>[] ⧉)
            ⤷ egress_prefix_list_ids (<string[]>[] ⧉)
            ⤷ egress_security_groups (<string[]>[] ⧉) ♻︎
            ⤷ egress_self (boolean[] ⧉)

        Security
            ⤷ revoke_rules_on_delete (boolean)

    (툴팁 헬퍼텍스트)

        ✨ 이 설명에 대한 문장을 두 문장으로 나눠서, 첫 번째 문장은 중요한 내용으로, 두 번째 문장은 덜 중요한 문장으로 영어로 포멀하게 줄래? (Primary/Secondary)









        ingress_security_groups (<string[]>[] ⧉) ♻︎
        egress_security_groups (<string[]>[] ⧉) ♻︎



START 











































                        (UI 폴리싱)
                        
                            ✨ 아코디언 최하단 입력 폼 스타일은 margin bottom 20px 로 지정한다.

                    ✝︎ (안내글 및 테라폼 독점 아이디)

                        (주석)

                            /** Document the arguments that cannot be retrieved in the guidance */

                        (안내글)

                            ✨ boto3 describe api 미지원 응답 필드를 안내한다.
                            ✨ note.rb 파일의 안내글 파라미터 목록을 활용한다.

                        (테라폼 독점 아이디)

                            ✨ 폼 태그 조건부 렌더링을 수정한다.

                        ✨ ECS Task Definition 을 {{__파스칼케이스_띄어쓰기_AWS제외__}} 로 치환한다.

            (다) 
                (1) AwsResourceDeletePage.tsx ⇢ 마킹 값 전체 치환

                    📁 src
                        ⤷ 📁 page
                            ⤷ 📄 AwsResourceDeletePage.tsx

                    (마킹 값 치환)

                        awsSecurityGroup
                        security_group
                        {{__식별자_라벨__}}
                        {{__식별자_스네이크케이스_파라미터명__}}

                    » (제거 리소스)

                        (주석)

                            /** 삭제 대상 리소스 목록 랜더링부 */

                        (JSX 엘리먼트)

                            tab === 'awsSecurityGroup' && (
                                <>
                                    <td>{String(filteredResourceItems.findIndex(i => i.security_group_id === item.security_group_id) + 1).padStart(3, '0')}</td>
                                    <td>{item.tags?.Name || ''}</td>
                                    <td>{{__식별자_라벨__}}: {item.{{__식별자_스네이크케이스_파라미터명__}} || ''}</td>
                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                </>
                            )

                    » (제거 예정 리소스)

                        (주석)
                                    
                            /** 삭제 예정 리소스 목록 랜더링부 */
                                    
                        (JSX 엘리먼트)

                            tab === 'awsSecurityGroup' && (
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
                                    
                            awsSecurityGroup: 'security_group_id'

            (라)
                (1) AwsDraftVersionPage.tsx ⇢ 마킹 값 전체 치환

                    📁 src
                        ⤷ 📁 page
                            ⤷ 📄 AwsDraftVersionPage.tsx

                    (마킹 값 치환)

                        awsSecurityGroup
                        security_group
                        {{__제외대상_스네이크케이스_파라미터명__}}

                    » (조건부 ID 렌더링)

                        (주석)

                            /** The section where the ID parameter changes depending on the selected tab */

                        (조건부 코드)

                            tab === 'awsSecurityGroup' ? item.security_group_id
                                    
                    » (페이로드 제외)

                        (주석)
                                    
                            /** Parameters that do not need to be exposed to the user */

                        (조건부 코드)

                            tab === 'awsSecurityGroup' ? [
                                '{{__제외대상_스네이크케이스_파라미터명__}}',
                            ]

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

                        ✝︎ (string select multi-select)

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

                    » (슬라이드 복제 점검)

                        (원본 레코드)

                            aws-deploy-001

                        ✨ reconfigure 를 진행하여 슬라이드를 복제하고 기존 슬라이드는 제거한다.

                        (레코드 이름)

                            aws-deploy-001-duplicate

                        ✨ 플랫폼에서 배포를 진행한다.

                        ✝︎ (엔티티 비교 데이터 수집)

                            📁 workspace
                                ⤷ 📁 user_name
                                    ⤷ 📁 최신배포시간
                                        ⤷ 📁 tofu_module
                                            ⤷ 📁 module_name

                            (커맨드)

                                tofu show -json terraform.tfstate > duplicate.json

                        (엔티티 정리)

                            ✨ 플랫폼에서 엔티티를 정리한다.

                        ✝︎ (비교 검증)

                            (비교 도구)

                                https://magickit.net/

                            ✨ "values": 로 엔티티를 찾는다.
                            ✨ baseline 데이터를 기준으로 비교하면 속도가 개선한다.

                (2) 교차 리전 검증. 

                    (원본 레코드)

                        aws-deploy-001

                    (레코드 이름)
                        
                        aws-deploy-002-cross-region

                    (교차 리전)

                        도쿄 리전 (ap-northeast-1)

                    ✨ Expand ALL 로 아코디언을 열고 리전 종속 값 프리픽스를 검색하여 치환한다.

                    » (리소스 종속 값)

                        ✝︎ (region)

                            ap-

                        ✝︎ (vpc)

                            vpc-01a0ac1060f77ff13

                        ✝︎ (subnet)

                            subnet-09c2b667b498eda40,subnet-01bab825948565b96

                        ✝︎ (security group)

                            sg-03b1cbd5247e076b7,sg-00f2416bac64105b2

                        ✝︎ (ami)

                            ami-09cd9fdbf26acc6b4

                    ✨ 플랫폼에서 배포를 진행한다.

                    » (엔티티 비교 데이터 수집)

                        📁 workspace
                            ⤷ 📁 user_name
                                ⤷ 📁 최신배포시간
                                    ⤷ 📁 tofu_module
                                        ⤷ 📁 module_name

                        (커맨드)

                            tofu show -json terraform.tfstate > cross-region.json

                    (엔티티 정리)

                        ✨ 플랫폼에서 엔티티를 정리한다.

                    ✝︎ (비교 검증)

                        (비교 도구)

                            https://magickit.net/

                        ✨ "values": 로 엔티티를 찾는다.
                        ✨ baseline 데이터를 기준으로 비교하면 속도가 개선한다.

                (3) 교차 어카운트 검증.

                    (어카운트)

                        535021407781 (opentofu)
                
                    » (시드니)

                        (원본 레코드)

                            aws-deploy-001

                        (레코드 이름)

                            aws-deploy-001-cross-account-sydney

                        ✨ Expand ALL 로 아코디언을 열고 리전 종속 값 프리픽스를 검색하여 치환한다.

                        » (어카운트 리전 종속 값)

                            ✝︎ (account)

                                535021407781 ⇢ 977099011692

                            ✝︎ (region)

                                ap-

                            (vpc)

                                vpc-088e54fa0cffe5bba

                            (subnet)

                                subnet-048be3cb767e012b9,subnet-01874dac869cf5312

                            (security group)

                                sg-03f302b0ea3f1b42b,sg-0af91e7d7d36d9e50

                            (ami)

                                ami-0b3c832b6b7289e44

                            ✨ MODULE.md 파일의 테스트 케이스를 확인한다.

                        ✨ 플랫폼에서 배포를 진행한다.

                        » (엔티티 비교 데이터 수집)

                            📁 workspace
                                ⤷ 📁 user_name
                                    ⤷ 📁 최신배포시간
                                        ⤷ 📁 tofu_module
                                            ⤷ 📁 module_name

                            (커맨드)

                                tofu show -json terraform.tfstate > cross-account-sydney.json

                        (엔티티 정리)

                            ✨ 플랫폼에서 엔티티를 정리한다.

                        ✝︎ (비교 검증)

                            (비교 도구)

                                https://magickit.net/

                            ✨ "values": 로 엔티티를 찾는다.
                            ✨ baseline 데이터를 기준으로 비교하면 속도가 개선한다.

                    » (도쿄)

                        (원본 레코드)
                
                            aws-deploy-001

                        (레코드 이름)

                            aws-deploy-001-cross-account-tokyo

                        ✨ Expand ALL 로 아코디언을 열고 리전 종속 값 프리픽스를 검색하여 치환한다.

                        » (어카운트 리전 종속 값)

                            ✝︎ (account)

                                535021407781 ⇢ 977099011692

                            ✝︎ (region)

                                ap-

                            ✝︎ (vpc)

                                vpc-0383ca277f7a3cb1e

                            ✝︎ (subnet)

                                subnet-05640414a3e44b817,subnet-010d433ae735a57d7

                            ✝︎ (security group)

                                sg-0a26fe9d271d7f056,sg-037072fc0427da5d9

                            ✝︎ (ami)

                                ami-09cd9fdbf26acc6b4
        
                            ✨ MODULE.md 파일의 테스트 케이스를 확인한다.

                        ✨ 플랫폼에서 배포를 진행한다.

                        » (엔티티 비교 데이터 수집)

                            📁 workspace
                                ⤷ 📁 user_name
                                    ⤷ 📁 최신배포시간
                                        ⤷ 📁 tofu_module
                                            ⤷ 📁 module_name

                            (커맨드)

                                tofu show -json terraform.tfstate > cross-account-tokyo.json

                        (엔티티 정리)

                            ✨ 플랫폼에서 엔티티를 정리한다.

                        ✝︎ (비교 검증)

                            (비교 도구)

                                https://magickit.net/

                            ✨ "values": 로 엔티티를 찾는다.
                            ✨ baseline 데이터를 기준으로 비교하면 속도가 개선한다.

            (라)
                (1) 컬럼 복사 점검.

                    ✨ 테이블로 describe api 진행하여 컬럼을 복사하고 구글 스프레드시트에서 확인한다.



    4.5 프로젝트 정리.

        ✝︎ 원상복구
            (가). 백엔드 workspace 폴더 정리 코드 주석 해제. [🔗 6.5]
            (나). 백엔드 소스 코드 빌드.
        






 

















=end
