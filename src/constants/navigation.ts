import {Home, ClipboardList, Building2, Settings, FilePen} from 'lucide-react';
import { LucideIcon } from 'lucide-react';

export interface NavTab {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const tabs: NavTab[] = [
  { label: '홈',    href: '/',     icon: Home },
  { label: '주문',  href: '/orders',   icon: FilePen },
  { label: '현황',  href: '/status',   icon: ClipboardList },
  { label: '거래처', href: '/clients',  icon: Building2 },
  { label: '설정',  href: '/settings', icon: Settings },
];
