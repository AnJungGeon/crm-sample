import Link from 'next/link';
import {MenuItemProps} from "@/types";

export default function MenuGrid({ item } : MenuItemProps) {
    return (
        <div className="px-4 pt-5">
            <p className="text-gray-500 text-sm mb-3 font-bold">메뉴</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {item.map(({ label, href, emoji, bgColor }) => (
                    <Link key={href} href={href}
                          className="bg-white rounded-2xl p-5 flex flex-col items-start justify-center gap-2 shadow-sm">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                             style={{ backgroundColor: bgColor }}>
                            <span className="text-3xl">{emoji}</span>
                        </div>
                        <span className="text-sm font-medium text-gray-700 mt-1">{label}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
