
import { Outlet } from 'react-router-dom'
import BottomNavigation from '../components/BottomNavigation'

function MainLayout() {
  return (
    <div className="min-h-dvh bg-fond">
      <main className="w-full min-w-0 pb-24">
        <Outlet />
      </main>

      <BottomNavigation />
    </div>
  )
}

export default MainLayout
