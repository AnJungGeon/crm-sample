import {useMemo, useState} from "react";
import { Input } from '@/components/ui/input';
import { LoginInputProps } from '@/types';
import { loginInputConfig } from '@/constants/loginConfig';
import {Eye, EyeOff} from "lucide-react";

export default function LoginInput({type, value, onChange}: LoginInputProps) {
    const [showPassword, setShowPassword] = useState(false);
    const {label, placeholder, inputType} = loginInputConfig[type];
    const isPassword = type === 'password';

    return (
        <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-gray-700">{label}</label>
            <div className="relative">
                <Input
                    type={isPassword && !showPassword ? 'password' : 'text'}
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full px-4 py-6 rounded-xl border border-gray-300 text-sm"
                    style={{ background: '#F9FAFB' }}
                />
                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                    >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                )}
            </div>
        </div>
    );
}