'use client'

import { useState } from 'react';
import { X } from 'lucide-react';
import { Client } from '@/constants/dummyClients';
import { dummyClients } from '@/constants/dummyClients';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    onSelect: (client: Client) => void;
}

export default function ClientSearchModal({isOpen, onClose, onSelect}: Props) {
    const [search, setSearch] = useState('');

    if(!isOpen){return null;}

    const filtered = dummyClients.filter(client =>
     client.name.includes(search) || client.address.includes(search));

    return (
        <div className="fixed inset-0 z-50 flex flex-col justify-end">
            <div className="absolute inset-0 bg-black/40" onClick={onClose} />
            <div className="relative bg-white rounded-t-2xl p-4 z-10">

                {/* 헤더 */}
                <div className="flex items-center justify-between mb-4">
                    <p className="font-semibold text-black text-base">거래처 검색</p>
                    <button onClick={onClose}>
                        <X size={20} className="text-gray-500" />
                    </button>
                </div>

                {/* 검색 input */}
                <div className="bg-gray-100 rounded-xl px-3 py-2 flex items-center gap-2 mb-4">
                    <input
                        type="text"
                        placeholder="거래처명, 주소 검색..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="bg-transparent flex-1 text-sm outline-none text-black"
                    />
                </div>

                {/* 거래처 리스트 */}
                <div className="flex flex-col max-h-80 overflow-y-auto">
                    {filtered.map((client, index) => (
                        <div key={client.id}>
                            <div className="flex items-center justify-between py-3">
                                <div className="flex items-center gap-3">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-600 font-medium">
                    {client.region}
                  </span>
                                    <div>
                                        <p className="font-semibold text-black text-sm">{client.name}</p>
                                        <p className="text-xs text-gray-500">{client.address}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => { onSelect(client); onClose(); }}
                                    className="text-sm px-3 py-1 rounded-lg"
                                    style={{ backgroundColor: '#E8F0FD', color: '#1B63C6' }}>
                                    선택
                                </button>
                            </div>
                            {index < filtered.length - 1 && <div className="border-t border-gray-100" />}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

}