import React from 'react';

import '../css/login-page.css';

const LoginPage: React.FC = () => {

    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('로그인 요청:', { email, password });
    };

    return (
        <div className="login-page-group">
            <div className="login-page-content">
                <h1>🔐 로그인</h1>
                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="이메일 주소"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="비밀번호"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit">로그인</button>
                </form>
                <a href="/" className="login-page-link">홈으로 돌아가기</a>
            </div>
        </div>
    )
}

export default LoginPage;
