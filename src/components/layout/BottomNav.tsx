'use client'

import Link from 'next/link';
import {usePathname} from "next/navigation";
import {tabs} from '@/constants/navigation';


const hideNavPaths = ['/login'];

export default function BottomNav() {
    const pathname = usePathname();

    if (hideNavPaths.includes(pathname)) return null;

    return (
        <div
            className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-200 flex items-center justify-around z-50">
            {tabs.map(({label, href, icon: Icon}) => {
                const isActive = pathname.startsWith(href);
                return (
                    <Link key={href} href={href}
                          className="relative flex flex-col items-center justify-center gap-1 flex-1 h-full">
                        <Icon size={22} color={isActive ? 'var(--primary)' : 'var(--tab-inactive)'}/>
                        <span className="text-xs" style={{color: isActive ? 'var(--primary)' : 'var(--tab-inactive)'}}>
                          {label}
                        </span>
                        {isActive && (
                            <div className="absolute bottom-0 w-8 h-0.5" style={{backgroundColor: 'var(--primary)'}}/>
                        )}
                    </Link>
                );
            })}

        </div>
    )
}