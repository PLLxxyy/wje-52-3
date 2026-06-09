import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { getIcon } from '@/components/icons';
import SkillMap from '@/components/SkillMap';
import TrainingRecords from '@/components/TrainingRecords';
import AchievementBadges from '@/components/AchievementBadges';
import { ArrowLeft, Trophy, Target, BookOpen, RotateCcw } from 'lucide-react';

export default function SportDetail() {
  const { getSelectedSport, getProgressPercentage, getSportRecords, goBack, resetAllData } = useAppStore();
  const [activeTab, setActiveTab] = useState<'skills' | 'training' | 'achievements'>('skills');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const sport = getSelectedSport();

  if (!sport) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <p className="text-slate-400">未找到运动信息</p>
      </div>
    );
  }

  const progress = getProgressPercentage(sport);
  const records = getSportRecords(sport.id);
  const totalHours = records.reduce((sum, r) => sum + r.duration, 0) / 60;
  const SportIcon = getIcon(sport.icon);

  const tabs = [
    { id: 'skills' as const, label: '技能地图', icon: Target },
    { id: 'training' as const, label: '训练记录', icon: BookOpen },
    { id: 'achievements' as const, label: '成就徽章', icon: Trophy },
  ];

  const handleReset = () => {
    if (confirm('确定要重置所有数据吗？此操作不可恢复！')) {
      resetAllData();
    }
    setShowResetConfirm(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div
        className="h-48 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${sport.color}40 0%, ${sport.color}10 100%)`,
        }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, ${sport.color}40 0%, transparent 50%), radial-gradient(circle at 80% 80%, ${sport.color}30 0%, transparent 50%)`,
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 -mt-32 relative z-10">
        <button
          onClick={goBack}
          className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          返回运动选择
        </button>

        <div className="bg-slate-800/80 backdrop-blur-xl rounded-3xl p-8 border border-slate-700 shadow-2xl mb-8">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div
              className="w-24 h-24 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{
                backgroundColor: `${sport.color}20`,
                boxShadow: `0 0 40px -10px ${sport.color}50`,
              }}
            >
              <SportIcon className="w-12 h-12" style={{ color: sport.color }} />
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-3xl md:text-4xl font-bold text-white">
                  {sport.name}
                </h1>
                {sport.isCustom && (
                  <span className="px-3 py-1 text-xs font-medium bg-slate-700 text-slate-300 rounded-full">
                    自定义
                  </span>
                )}
              </div>
              <p className="text-slate-400 mt-2">{sport.description}</p>
            </div>

            <div className="text-center md:text-right">
              <div
                className="text-5xl font-bold mb-1"
                style={{ color: sport.color }}
              >
                {progress}%
              </div>
              <p className="text-slate-400 text-sm">总体进度</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-8">
            <StatCard
              label="已掌握技能"
              value={sport.categories.reduce(
                (sum, cat) => sum + cat.skills.filter((s) => s.status === 'mastered').length,
                0
              )}
              total={sport.categories.reduce((sum, cat) => sum + cat.skills.length, 0)}
              color={sport.color}
            />
            <StatCard
              label="训练次数"
              value={records.length}
              suffix="次"
              color={sport.color}
            />
            <StatCard
              label="累计时长"
              value={totalHours.toFixed(1)}
              suffix="小时"
              color={sport.color}
            />
          </div>

          <div className="h-2 bg-slate-700 rounded-full overflow-hidden mt-8">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{
                width: `${progress}%`,
                background: `linear-gradient(90deg, ${sport.color}, ${sport.color}dd)`,
                boxShadow: `0 0 20px ${sport.color}50`,
              }}
            />
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700 mb-8">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 px-6 py-4 font-medium transition-all relative ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <TabIcon className="w-5 h-5" />
                  {tab.label}
                  {isActive && (
                    <div
                      className="absolute bottom-0 left-0 right-0 h-0.5"
                      style={{ backgroundColor: sport.color }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pb-12">
          {activeTab === 'skills' && <SkillMap sport={sport} />}
          {activeTab === 'training' && <TrainingRecords sport={sport} />}
          {activeTab === 'achievements' && <AchievementBadges />}
        </div>

        <div className="fixed bottom-6 right-6">
          {showResetConfirm ? (
            <div className="flex items-center gap-2 bg-slate-800 rounded-xl p-2 border border-red-500/50 shadow-xl">
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-sm rounded-lg transition-colors"
              >
                确认重置
              </button>
              <button
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-sm rounded-lg transition-colors"
              >
                取消
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowResetConfirm(true)}
              className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 rounded-xl border border-slate-700 shadow-xl transition-all"
              title="重置所有数据"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: number | string;
  total?: number;
  suffix?: string;
  color: string;
}

function StatCard({ label, value, total, suffix, color }: StatCardProps) {
  return (
    <div className="text-center p-4 bg-slate-700/30 rounded-xl">
      <p className="text-2xl font-bold text-white">
        {value}
        {total !== undefined && (
          <span className="text-slate-500 text-lg"> / {total}</span>
        )}
        {suffix && <span className="text-slate-400 text-base ml-1">{suffix}</span>}
      </p>
      <p className="text-sm" style={{ color: `${color}aa` }}>
        {label}
      </p>
    </div>
  );
}
