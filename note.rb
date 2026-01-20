=begin



5. [프론트] ⇢ 전체 기능 점검에서 트러블 슈팅을 목표로하면 작업 속력이 개선한다. ⭐

                                

START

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
