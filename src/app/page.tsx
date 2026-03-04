import MenuGrid from '@/components/layout/MenuGrid';
import { menuItems } from '@/constants/menuItems';
import UserInfo from "@/components/home/UserInfo";
import {users} from "@/constants/dummyUser";
import UserOrderInfo from "@/components/home/UserOrderInfo";
import { mockOrderState } from '@/constants/mockOrderState';



export default function HomePage() {
  return (
      <div className="min-h-screen bg-gray-50">
        <div className="px-5 pt-10 pb-6" style={{ backgroundColor: 'var(--primary)' }}>
          <UserInfo user={users[0]}/>
          <UserOrderInfo orderState={mockOrderState} userId={users[0].id} />
        </div>
        <MenuGrid item={menuItems} />
      </div>
  )
}