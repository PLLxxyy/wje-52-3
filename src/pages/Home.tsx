import { useAppStore } from '@/store/useAppStore';
import SportSelector from '@/components/SportSelector';
import SportDetail from '@/components/SportDetail';
import AchievementPopup from '@/components/AchievementPopup';

export default function Home() {
  const view = useAppStore((state) => state.view);

  return (
    <div className="min-h-screen bg-slate-900">
      {view === 'select' && <SportSelector />}
      {view === 'detail' && <SportDetail />}
      <AchievementPopup />
    </div>
  );
}
