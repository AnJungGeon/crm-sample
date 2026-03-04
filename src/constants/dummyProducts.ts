export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
}

export const dummyProducts: Product[] = [
    { id: '1', name: '아메리카노',  description: '에스프레소 샷 2개 기준', price: 4500 },
    { id: '2', name: '카페라떼',   description: '우유 베이스 에스프레소',  price: 5500 },
    { id: '3', name: '카푸치노',   description: '우유 거품 에스프레소',    price: 5500 },
];