import { OrderStateProps } from "@/types/orderState";

export default function UserOrderInfo({orderState, userId}: OrderStateProps) {
    const order = orderState.find(o => o.userId === userId);
    if (!order) {
        return null;
    }
    return (
        <div className="flex gap-3">
            <div className="flex-1 bg-white/20 rounded-xl p-3">
                <p className="text-white/80 text-xs">오늘 주문</p>
                <p className="text-blue-400 text-xl font-bold">{order.todayOrders}건</p>
            </div>
            <div className="flex-1 bg-white/20 rounded-xl p-3">
                <p className="text-white/80 text-xs">출고 대기</p>
                <p className="text-xl font-bold text-green-500">{order.pendingShipments}건</p>
            </div>
        </div>
    )
}
