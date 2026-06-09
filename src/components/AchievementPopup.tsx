import { useEffect, useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { getIcon } from '@/components/icons';
import { Sparkles, X } from 'lucide-react';
import type { Achievement } from '@/types';

export default function AchievementPopup() {
  const { newlyUnlockedAchievements, clearNewAchievements } = useAppStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (newlyUnlockedAchievements.length > 0 && !visible) {
      setCurrentIndex(0);
      setVisible(true);
    }
  }, [newlyUnlockedAchievements.length, visible]);

  const currentAchievement = newlyUnlockedAchievements[currentIndex];

  const handleClose = () => {
    setVisible(false);
    setTimeout(() => {
      clearNewAchievements();
      setCurrentIndex(0);
    }, 300);
  };

  const handleNext = () => {
    if (currentIndex < newlyUnlockedAchievements.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      handleClose();
    }
  };

  if (!visible || !currentAchievement) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={handleClose}
      />
      <div className="relative z-10 animate-bounce-in">
        <AchievementCard
          achievement={currentAchievement}
          onClose={handleClose}
          onNext={handleNext}
          currentIndex={currentIndex}
          total={newlyUnlockedAchievements.length}
        />
      </div>
    </div>
  );
}

interface AchievementCardProps {
  achievement: Achievement;
  onClose: () => void;
  onNext: () => void;
  currentIndex: number;
  total: number;
}

function AchievementCard({ achievement, onClose, onNext, currentIndex, total }: AchievementCardProps) {
  const Icon = getIcon(achievement.icon);

  return (
    <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-3xl p-8 max-w-sm w-full border-2 border-amber-500/50 shadow-2xl shadow-amber-500/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-orange-500/10 pointer-events-none" />

      <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-orange-500/20 rounded-full blur-3xl animate-pulse delay-100" />

      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors z-10"
      >
        <X className="w-5 h-5 text-slate-400" />
      </button>

      <div className="relative z-10 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
          <span className="text-amber-400 font-medium">成就解锁！</span>
          <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
        </div>

        <div className="relative w-24 h-24 mx-auto mb-6">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl rotate-6 animate-pulse" />
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl -rotate-3 animate-pulse delay-75" />
          <div className="relative w-full h-full bg-gradient-to-br from-amber-300 via-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/50">
            <Icon className="w-12 h-12 text-white" />
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white mb-2">{achievement.name}</h3>
        <p className="text-slate-400 mb-6">{achievement.description}</p>

        {total > 1 && (
          <p className="text-sm text-slate-500 mb-4">
            {currentIndex + 1} / {total}
          </p>
        )}

        <button
          onClick={onNext}
          className="px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white rounded-xl font-semibold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-amber-500/30"
        >
          {currentIndex < total - 1 ? '下一个' : '太棒了！'}
        </button>
      </div>
    </div>
  );
}
