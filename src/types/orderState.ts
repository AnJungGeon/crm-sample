export interface OrderState {
    userId: number;
    todayOrders: number;
    pendingShipments: number;
}

export interface OrderStateProps {
    orderState: OrderState[],
    userId: number
}