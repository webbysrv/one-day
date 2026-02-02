import { useState } from 'react';
import TodayPage from './pages/TodayPage';
import HistoryPage from './pages/HistoryPage';
import BottomNav from './components/BottomNav';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('today');

  return (
    <div className="flex justify-center min-h-screen bg-background text-primary antialiased">
      <div className="w-full max-w-[390px] min-h-screen flex flex-col relative bg-white sm:border-x sm:border-gray-100">
        <main className="flex-1 px-6 pt-12 pb-24">
          {activeTab === 'today' ? <TodayPage /> : <HistoryPage />}
        </main>
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  )
}

export default App;
