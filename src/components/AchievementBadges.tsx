import { useAppStore } from '@/store/useAppStore';
import { getIcon } from '@/components/icons';
import type { Achievement } from '@/types';

export default function AchievementBadges() {
  const { achievements } = useAppStore();
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">成就徽章</h2>
        <span className="text-sm text-slate-400">
          已解锁 {unlockedCount} / {achievements.length}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {achievements.map((achievement) => (
          <AchievementCard key={achievement.id} achievement={achievement} />
        ))}
      </div>
    </div>
  );
}

interface AchievementCardProps {
  achievement: Achievement;
}

function AchievementCard({ achievement }: AchievementCardProps) {
  const Icon = getIcon(achievement.icon);

  return (
    <div
      className={`group relative p-4 rounded-xl border-2 transition-all duration-300 ${
        achievement.unlocked
          ? 'bg-gradient-to-br from-amber-500/20 to-orange-500/10 border-amber-500/40'
          : 'bg-slate-800/30 border-slate-700 opacity-60'
      }`}
    >
      <div
        className={`w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center transition-all ${
          achievement.unlocked
            ? 'bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/30'
            : 'bg-slate-700'
        }`}
      >
        <Icon
          className={`w-6 h-6 ${
            achievement.unlocked ? 'text-white' : 'text-slate-500'
          }`}
        />
      </div>

      <h4
        className={`text-sm font-semibold text-center ${
          achievement.unlocked ? 'text-amber-300' : 'text-slate-500'
        }`}
      >
        {achievement.name}
      </h4>

      <p
        className={`text-xs text-center mt-1 ${
          achievement.unlocked ? 'text-slate-400' : 'text-slate-600'
        }`}
      >
        {achievement.description}
      </p>

      {achievement.unlocked && achievement.unlockedAt && (
        <p className="text-xs text-center mt-2 text-amber-500/70">
          {new Date(achievement.unlockedAt).toLocaleDateString('zh-CN')}
        </p>
      )}

      {!achievement.unlocked && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-xs text-slate-400">未解锁</span>
        </div>
      )}
    </div>
  );
}
