import { LoginInputType } from '@/types';

export const loginInputConfig: Record<LoginInputType, { label: string; placeholder: string; inputType: string }> = {
    companyCode: { label: '회사코드',   placeholder: '회사코드 입력',   inputType: 'text' },
    companyId:   { label: '회사 ID',   placeholder: '회사 ID 입력',   inputType: 'text' },
    userId:      { label: '사용자 ID', placeholder: '사용자 ID 입력', inputType: 'text' },
    password:    { label: '비밀번호',   placeholder: '비밀번호 입력',  inputType: 'password' },
};
