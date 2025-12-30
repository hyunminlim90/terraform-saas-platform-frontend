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
                    <p className="logout-message">Are you sure you want to log out?</p>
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
                            Confirm
                        </button>
                        <button 
                            className="logout-cancel-btn"
                            onClick={closeToast}
                        >
                            Cancel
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
            title: 'Resource Management',
            children: ['Create', 'Edit', 'Apply Changes', 'Delete', 'View Resources']
        },
        {
            title: 'Account',
            children: ['Login', 'Sign Up', 'Profile', 'Notification', 'Usage Overview']
        },
        {
            title: 'Credentials',
            children: ['Add Token', 'Manage Tokens', 'Verify Credentials', 'Set Environments', 'Rotate Keys']
        },
        {
            title: 'Documentation',
            children: ['Help Center', 'Contact Support', 'Parameter Guide', 'Report a Bug', 'Changelog']
        },
        {
            title: 'Advertising Inquiries',
            children: ['Ad Partnerships', 'Display Methods', 'Pricing Inquiry', 'Contact Info', 'FAQ']
        },
        {
            title: 'Search',
            children: ['Search Resources', 'Search Modules', 'Search Accounts', 'Search Error Codes', 'Full Search']
        }
    ];

    const dropdownItems = navItems.find((item) => item.title === hoveredItem)?.children.map((child) => {

        let label = child;

        if (hoveredItem === 'Account') {
            if (child === 'Login' && isLoggedInRef.current) label = 'Logout';
            if (child === 'Sign Up' && isLoggedInRef.current) label = 'Security';
        }
    
        let linkTo: string | null = null;
    
        switch (label) {
            case 'Login':
                linkTo = 'login';
                break;
            case 'Sign Up':
                linkTo = 'signup';
                break;
            case 'Add Token':
                linkTo = 'sts/input';
                break;
            case 'Manage Tokens':
                linkTo = 'sts/token-list';
                break;
            case 'View Resources': // 구상 중
                linkTo = 'aws/resource/update';
                break;
            case 'Edit':
                linkTo = 'aws/resource/update';
                break;
            case 'Create':
                linkTo = 'aws/resource/create';
                break;
            case 'Apply Changes':
                linkTo = 'aws/draft/version';
                break;
            case 'Delete':
                linkTo = 'aws/resource/delete';
                break;
            default:
                linkTo = null;
        }

        if (label === 'Logout') {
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
                    toast.success('You have been logged out. Thank you for using our service!', toastOptions.message);
                    navigate("/login"); 
                })
            } else if (response.status === 401) {
                return response.json()
                .then((data) => {
                    toast.error(`Logout attempt failed. Please try again.`, toastOptions.message);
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