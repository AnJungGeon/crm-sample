'use client';

import TopBar from '@/components/layout/TopBar';
import { dummyProducts } from '@/constants/dummyProducts';
import { useOrderStore } from '@/store/orderStore';
import ClientSearchModal from './ClientSearchModal';

export default function OrderPage() {
    const { selectedClient, orderItems, isModalOpen, setSelectedClient, setIsModalOpen, updateQuantity } = useOrderStore();

    const total = orderItems.reduce((sum, item) => {
        const product = dummyProducts.find(p => p.id === item.productId);
        return sum + (product ? product.price * item.quantity : 0);
    }, 0);

        return (
            <div className="min-h-screen bg-gray-50 pb-24">
                <TopBar title="주문작성" />

                <div className="pt-14 px-4 flex flex-col gap-4">

                    {/* 거래처 선택 */}
                    <div className="bg-white rounded-2xl p-4 shadow-sm">
                        <p className="text-black text-sm font-semibold mb-3">거래처 선택 <span className="text-red-500">*</span></p>
                        <div className="border-t border-gray-400 mb-3" />
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                                    <span>🏢</span>
                                </div>
                                <div>
                                    <p className="font-semibold text-black">{selectedClient.name}</p>
                                    <p className="text-sm text-gray-500">{selectedClient.address}</p>
                                </div>
                            </div>
                            <button className="text-sm px-4 py-2 rounded-lg font-bold" style={{ backgroundColor: '#E8F0FD', color: '#1B63C6' }} onClick={() => setIsModalOpen(true)}>변경</button>                        </div>
                    </div>

                    {/* 품목 선택 */}
                    <div className="bg-white rounded-2xl p-4 shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                            <p className="text-sm font-semibold text-black">품목 선택 <span className="text-red-500">*</span></p>
                            <button className="text-sm px-3 py-1 rounded-lg text-white" style={{ backgroundColor: 'var(--primary)' }}>
                                + 추가
                            </button>
                        </div>
                        <div className="border-t border-gray-400 mb-3" />
                        <div className="flex flex-col gap-4">
                            {orderItems.map((item) => {
                                const product = dummyProducts.find(p => p.id === item.productId);
                                if (!product) return null;
                                return (
                                    <div key={item.productId} className="flex flex-col">
                                        <div className="flex items-center justify-between py-3">
                                            <div>
                                                <p className="font-semibold text-black">{product.name}</p>
                                                <p className="text-sm text-gray-500">{product.description}</p>
                                                <p className="text-sm font-semibold" style={{ color: 'var(--primary)' }}>
                                                    ₩{product.price.toLocaleString()} / ea
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <button onClick={() => updateQuantity(item.productId, -1)}
                                                        className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-bold text-black">
                                                    −
                                                </button>
                                                <span className="w-4 text-center font-semibold text-black">{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.productId, 1)}
                                                        className="w-8 h-8 rounded-full text-white flex items-center justify-center font-bold"
                                                        style={{ backgroundColor: 'var(--primary)' }}>
                                                    +
                                                </button>
                                            </div>
                                        </div>
                                         <div className="border-t border-gray-400" />
                                    </div>
                                );
                            })}
                        </div>

                        <p className="text-sm text-gray-400 mt-4">+ 더 추가하려면 추가 버튼을 눌러주세요</p>
                    </div>

                    {/* 합계 */}
                    <div className="bg-white rounded-2xl p-4 shadow-sm flex justify-between items-center">
                        <p className="font-semibold text-black">합계</p>
                        <p className="text-lg font-bold" style={{ color: 'var(--primary)' }}>
                            ₩{total.toLocaleString()}
                        </p>
                    </div>

                    {/* 주문하기 버튼 */}
                    <button className="w-full py-4 rounded-2xl text-white font-semibold text-base"
                            style={{ backgroundColor: 'var(--primary)' }}>
                        주문하기
                    </button>
                </div>
                <ClientSearchModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSelect={(client) => { setSelectedClient(client); setIsModalOpen(false); }}
                />
            </div>
        );

}
