import { create } from 'zustand';
import { Client, dummyClients } from '@/constants/dummyClients';
import { OrderItem } from '@/types/order.types';

interface OrderStore {
  selectedClient: Client;
  orderItems: OrderItem[];
  isModalOpen: boolean;
  setSelectedClient: (client: Client) => void;
  setIsModalOpen: (open: boolean) => void;
  updateQuantity: (productId: string, delta: number) => void;
}

export const useOrderStore = create<OrderStore>((set) => ({
  selectedClient: dummyClients[0],
  isModalOpen: false,
  orderItems: [
    { productId: '1', quantity: 2 },
    { productId: '2', quantity: 12 },
    { productId: '3', quantity: 4 },
  ],
  setSelectedClient: (client) => set({ selectedClient: client }),
  setIsModalOpen: (open) => set({ isModalOpen: open }),
  updateQuantity: (productId, delta) =>
    set((state) => ({
      orderItems: state.orderItems.map((item) =>
        item.productId === productId
          ? { ...item, quantity: Math.max(0, item.quantity + delta) }
          : item
      ),
    })),
}));
