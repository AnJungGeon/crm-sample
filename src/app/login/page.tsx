import LoginHeader from '@/components/login/LoginHeader';
import LoginForm from '@/components/login/LogInForm';

export default function LoginPage() {
    return (
        <div className="min-h-screen flex flex-col" style={{ background: 'var(--primary)' }}>
            <LoginHeader />
            <LoginForm />
        </div>
    );
}
