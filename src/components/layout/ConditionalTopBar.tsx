'use client'

import { usePathname } from 'next/navigation';
import TopBar from './TopBar';

const topBarConfig: Record<string, string> = {
    '/orders': '주문',
    '/clients': '거래처',
    '/status' : '현황',
    '/settings': '설정',
};

const hideLayoutPaths = ['/login'];

export default function ConditionalTopBar() {
    const pathname = usePathname();
    const title = topBarConfig[pathname];

    if (hideLayoutPaths.includes(pathname)) return null;
    if (!title) return null;

    return <TopBar title={title} showBack={false} />;
}
