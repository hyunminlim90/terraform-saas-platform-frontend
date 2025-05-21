import React from 'react';
import { toast } from 'react-toastify';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { ToastContext } from '../context/ToastContext';
import { GlobalContext } from '../context/GlobalContext';
import { NavContext } from '../context/NavContext';

import '../css/nav.css';

const Nav: React.FC = () => {

    const { t, i18n } = useTranslation(); 
    
    const navigate = useNavigate();

    const {
        toastOptions
    } = React.useContext(ToastContext);

    const {
        isLoggedInRef,

        setSelectedAccount,
        setSelectedRegion,
        setTab,

        setResource,

        setResourcesToDelete
    } = React.useContext(GlobalContext);

    const {
        hoveredItem,
        setHoveredItem
    } = React.useContext(NavContext);

    const navWrapperRef = React.useRef<HTMLDivElement | null>(null);
    
    const [isFadingOut, setIsFadingOut] = React.useState(false);

    React.useEffect(() => {
        const handleOutsideMouse = (e: globalThis.MouseEvent) => {
            if (
                navWrapperRef.current &&
                !navWrapperRef.current.contains(e.target as Node)
            ) {   
                if (hoveredItem) {
                    setIsFadingOut(true);
                    setTimeout(() => {
                        setHoveredItem(null);
                        setIsFadingOut(false);
                    }, 200);
                }
            }
        };
      
        document.addEventListener('mousemove', handleOutsideMouse);
        return () => {
            document.removeEventListener('mousemove', handleOutsideMouse);
        };
    }, [hoveredItem]);

    const handleLanguageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        i18n.changeLanguage(event.target.value);
    };

    const handleLogout = () => {
        toast(
            ({ closeToast }) => (
                <div className="logout-toast">
                    <p className="logout-message">정말 로그아웃 하시겠어요?</p>
                    <div className="logout-buttons">
                        <button 
                            className="logout-confirm-btn"
                            onClick={() => {
                                setResource(null);
                                setResourcesToDelete(null);
                                setSelectedAccount('');
                                setSelectedRegion('');
                                setTab('');
                                isLoggedInRef.current = false;
                                logoutFetchApi();
                                closeToast();
                            }}
                        >
                                확인
                        </button>
                        <button 
                            className="logout-cancel-btn"
                            onClick={closeToast}
                        >
                            취소
                        </button>
                    </div>
                </div>
            ),
            {
                ...toastOptions.modal,
                className: 'logout-toast-wrapper'
            }
        );
    };

    const navItems = [
        {
            title: '리소스 관리',
            children: ['생성하기', '수정하기', '변경 적용하기', '삭제하기', '리소스 보기']
        },
        {
            title: '계정',
            children: ['로그인', '회원가입', '내 정보', '알림 설정', '사용량 조회']
        },
        {
            title: '자격 증명',
            children: ['임시 토큰 입력', '임시 토큰 관리', '자격 검증', '환경 변수 설정', '키 교체하기']
        },
        {
            title: '사용 설명서',
            children: ['도움말 센터', '문의하기', '파라미터 설정 방법', '버그 제보', '업데이트 로그']
        },
        {
            title: '광고 문의',
            children: ['광고 제휴', '노출 방식', '단가 문의', '연락처 정보', 'FAQ']
        },
        {
            title: '검색',
            children: ['리소스 검색', '모듈 검색', '계정 검색', '에러 코드 검색', '전체 검색']
        }
    ];

    const dropdownItems = navItems.find((item) => item.title === hoveredItem)?.children.map((child) => {

        let label = child;

        if (hoveredItem === '계정') {
            if (child === '로그인' && isLoggedInRef.current) label = '로그아웃';
            if (child === '회원가입' && isLoggedInRef.current) label = '보안 설정';
        }
    
        let linkTo: string | null = null;
    
        switch (label) {
            case '로그인':
                linkTo = 'login';
                break;
            case '회원가입':
                linkTo = 'signup';
                break;
            case '임시 토큰 입력':
                linkTo = 'sts/input';
                break;
            case '임시 토큰 관리':
                linkTo = 'sts/token-list';
                break;
            case '리소스 보기':
                linkTo = 'aws/resource/state';
                break;
            case '수정하기':
                linkTo = 'aws/resource/update';
                break;
            case '생성하기':
                linkTo = 'aws/resource/create';
                break;
            case '변경 적용하기':
                linkTo = 'aws/draft/version';
                break;
            case '삭제하기':
                linkTo = 'aws/resource/delete';
                break;
            default:
                linkTo = null;
        }

        if (label === '로그아웃') {
            return (
                <div key={child} className="dropdown-item" onClick={handleLogout}>
                    <div className="dropdown-label">{label}</div>
                </div>
            );
        }        
    
        return linkTo ? (
            <Link key={child} to={linkTo} className="dropdown-item">
                <div className="dropdown-label">{label}</div>
            </Link>
        ) : (
            <div key={child} className="dropdown-item">
                <div className="dropdown-label">{label}</div>
            </div>
        );
    });

    /**
     * 로그아웃 API 호출 템플릿
     */
    const logoutFetchApi = () => {
        fetch("https://java-sso.opentofu.click:1443/api/v1/auth/logout", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
            }),
            credentials: 'include'
        })
        .then((response) => {
            if (response.ok) {
                return response.json()
                .then((data) => {
                    toast.success('다음에 또 만나요!', toastOptions.message);
                    navigate("/login"); 
                })
            } else if (response.status === 401) {
                return response.json()
                .then((data) => {
                    toast.error(`로그아웃 시도가 실패했습니다. 다시 시도해 주세요.`, toastOptions.message);
                })
            }
        })
        .catch((error) => {
            // toast.error(`에러 발생: ${error || '알 수 없는 오류'}. 다시 시도해 주세요.`);
        });
    };

    // console.log("Nav 렌더링됨");
    return (
        <div className="navbar-wrapper" ref={navWrapperRef}>
            <nav className="navbar">
                <div className="language-selector">
                    <label htmlFor="language-selector-id"></label>
                    <select 
                        id='language-selector-id'
                        onChange={handleLanguageChange}
                        value={i18n.language}
                    >
                            <option value="ko">🇰🇷 한국어</option>
                            <option value="en">🇺🇸 English</option>
                            <option value="en-US">🇺🇸 English (US)</option>
                            <option value="en-GB">🇬🇧 English (UK)</option>
                            <option value="fr">🇫🇷 Français</option>
                            <option value="fr-CA">🇨🇦 Français (Canada)</option>
                    </select>
                </div>
                <ul className="navbar-list">
                    {
                        navItems.map((item) => (
                            <li
                                key={item.title}
                                onMouseEnter={() => setHoveredItem(item.title)}
                                className="navbar-item"
                            >
                                <button className="navbar-button">{item.title}</button>
                            </li>
                        ))
                    }
                </ul>
            </nav>

            {
                hoveredItem && (
                    <div className={`dropdown-container ${isFadingOut ? 'fade-out' : ''}`}>
                        <div className="dropdown-content">
                            {dropdownItems}
                        </div>
                    </div>
                )
            }
        </div>
    )
}

export default Nav;