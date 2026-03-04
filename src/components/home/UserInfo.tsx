import { UserProps } from "@/types/user";

export default function UserInfo({ user }: UserProps) {
    return (
        <>
            <div className="flex justify-between items-start mb-4">
                <div>
                    <p className="text-white text-sm">안녕하세요 👋</p>
                    <h1 className="text-white text-xl font-bold">{user.username} 영업관리</h1>
                </div>
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                    <span className="text-white text-sm">👤</span>
                </div>
            </div>
        </>
    )
}