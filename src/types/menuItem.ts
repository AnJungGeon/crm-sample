export interface MenuItem {
    label: string;
    href: string;
    emoji: string;
    bgColor: string;
}

export interface MenuItemProps {
    item: MenuItem[];
}