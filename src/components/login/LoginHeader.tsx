export default function LoginHeader() {
    return (
        <div className="flex flex-col items-center justify-center pt-20 pb-12 px-6">
            <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                style={{ background: 'rgba(255,255,255,0.2)' }}
            >
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                    <rect x="4" y="22" width="28" height="6" rx="2" fill="white" opacity="0.6"/>
                    <rect x="4" y="14" width="28" height="6" rx="2" fill="white" opacity="0.8"/>
                    <rect x="4" y="6" width="28" height="6" rx="2" fill="white"/>
                </svg>
            </div>
            <h1 className="text-white text-2xl font-bold tracking-widest">HHHH</h1>
            <p className="text-white text-sm mt-1 opacity-80">영업관리 시스템</p>
        </div>
    );
}
