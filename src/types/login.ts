export type LoginInputType = 'companyCode' | 'companyId' | 'userId' | 'password';

export interface LoginInputProps {
  type: LoginInputType;
  value: string;
  onChange: (value: string) => void;
}
