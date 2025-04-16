import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

import { NavContext } from '../context/NavContext';

import '../css/nav.css';

const Nav: React.FC = () => {

    const { hoveredItem, setHoveredItem } = React.useContext(NavContext);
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

    const navItems = [
        {
            title: '리소스 관리',
            children: ['생성하기', '수정하기', '삭제하기', '상태 보기', '로그 보기']
        },
        {
            title: '모듈 설정',
            children: ['OpenTofu 설정', '프로젝트 구성', '파라미터 관리', '백엔드 저장소', '모듈 가져오기']
        },
        {
            title: '계정',
            children: ['로그인', '회원가입', '내 정보', '알림 설정', '사용량 조회']
        },
        {
            title: '자격 증명',
            children: ['임시 토큰 입력', '만료 시간 확인', '자격 검증', '환경 변수 설정', '키 교체하기']
        },
        {
            title: '지원',
            children: ['도움말 센터', '문의하기', '가이드 문서', '버그 제보', '업데이트 로그']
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
        let linkTo: string | null = null;
    
        switch (child) {
            case '로그인':
                linkTo = 'login';
                break;
            case '회원가입':
                linkTo = 'signup';
                break;
            default:
                linkTo = null;
        }
    
        return linkTo ? (
            <Link key={child} to={linkTo} className="dropdown-item">
                <div className="dropdown-label">{child}</div>
            </Link>
        ) : (
            <div key={child} className="dropdown-item">
                <div className="dropdown-label">{child}</div>
            </div>
        );
    });
    
    return (
        <div className="navbar-wrapper" ref={navWrapperRef}>
            <nav className="navbar">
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