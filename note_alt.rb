=begin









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
