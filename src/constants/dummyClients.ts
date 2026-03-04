export interface Client {
    id: string;
    name: string;
    address: string;
    region: string;
}

export const dummyClients: Client[] = [
    { id: '1', name: '카페 A', address: '서울 영등포구 영등포로 123', region: '서울' },
    { id: '2', name: '카페 B', address: '서울 영등포구 당산로 456', region: '서울' },
    { id: '3', name: '카페 C', address: '서울 영등포구 여의대로 789', region: '서울' },
    { id: '4', name: '카페 D', address: '충북 청주시 서원구 개신동 1',  region: '청주' },
    { id: '5', name: '카페 E', address: '충북 청주시 서원구 개신동 2',  region: '청주' },
    { id: '6', name: '카페 F', address: '충북 청주시 서원구 개신동 3',  region: '청주' },
];