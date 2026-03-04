'use client'

import { useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';


interface TopBarProps {
    title: string;
    showBack?: boolean;
}

export default function TopBar({title, showBack = true}: TopBarProps) {
    const router = useRouter();

    return(
        <div className="fixed top-0 left-0 right-0 h-14 flex items-center px-4 z-50"
        style={{backgroundColor: 'var(--primary'}}>
            {showBack && (
                <button onClick={() => router.back()} className="text-white mr-3">
                    <ChevronLeft size={24}/>
                </button>
            )}
            <span className="text-white text-lg font-semibold">{title}</span>
        </div>
    )
}