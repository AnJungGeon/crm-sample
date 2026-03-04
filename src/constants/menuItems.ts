export interface MenuItem {
    label: string;
    href: string;
    emoji: string;
    bgColor: string;
}

export const menuItems: MenuItem[] = [
    { label: '주문작성',  href: '/orders/new',   emoji: '✏️', bgColor: '#E8F0FD' },
    { label: '주문현황',  href: '/orders',        emoji: '📋', bgColor: '#EDE9FE' },
    { label: '출고현황',  href: '/shipments',     emoji: '🚚', bgColor: '#D1FAE5' },
    { label: '실적조회',  href: '/performance',   emoji: '📈', bgColor: '#CFFAFE' },
    { label: '거래처관리', href: '/clients',       emoji: '🏢', bgColor: '#FCE7F3' },
    { label: '품목관리',  href: '/products',      emoji: '📦', bgColor: '#E3F2FD' },
    { label: '입점현황',  href: '/stores',        emoji: '🏪', bgColor: '#DCFCE7' },
    { label: '설정',     href: '/settings',      emoji: '⚙️', bgColor: '#F3F4F6' }
]