'use client'


import { useState } from 'react';
import { useRouter } from 'next/navigation';
import LoginInput from '@/components/login/LoginInput';
import { useAuthStore } from '@/store/authStore';
import { users } from '@/constants/dummyUser';

export default function LoginForm() {
    const router = useRouter();
    const { setUser } = useAuthStore();
    const [companyCode, setCompanyCode] = useState('');
    const [companyId, setCompanyId] = useState('');
    const [userId, setUserId] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        setUser(users[0]);
        router.push('/');
    };

    return (
        <div className="flex-1 bg-white relative" style={{ borderRadius: '32px 32px 0 0' }}>
            <div className="absolute -top-6 left-0 right-0 h-8 bg-white" style={{ borderRadius: '50% 50% 0 0 / 100% 100% 0 0' }} />
            <div className="px-6 pt-8 pb-10 flex flex-col gap-5">
                <LoginInput type="companyCode" value={companyCode} onChange={setCompanyCode} />
                <LoginInput type="companyId"   value={companyId}   onChange={setCompanyId} />
                <LoginInput type="userId"      value={userId}       onChange={setUserId} />
                <LoginInput type="password"    value={password}     onChange={setPassword} />
                <button
                    onClick={handleLogin}
                    className="w-full py-4 rounded-xl text-white font-semibold text-base mt-2 transition-opacity active:opacity-80"
                    style={{ background: 'var(--primary)' }}
                >
                    로그인
                </button>
                <p className="text-center text-xs text-gray-400 mt-2">Powered by Amaranth ERP System</p>
            </div>
        </div>
    );
}
