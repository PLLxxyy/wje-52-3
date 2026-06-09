import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { getIcon } from '@/components/icons';
import { Plus } from 'lucide-react';
import AddCustomSportModal from './AddCustomSportModal';
import type { Sport } from '@/types';

export default function SportSelector() {
  const { sports, selectSport, getProgressPercentage } = useAppStore();
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            小众运动进度追踪
          </h1>
          <p className="text-slate-400 text-lg">
            选择一项运动，开始你的技能树成长之旅
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sports.map((sport) => (
            <SportCard
              key={sport.id}
              sport={sport}
              progress={getProgressPercentage(sport)}
              onClick={() => selectSport(sport.id)}
            />
          ))}

          <button
            onClick={() => setShowAddModal(true)}
            className="group relative overflow-hidden rounded-2xl border-2 border-dashed border-slate-600 bg-slate-800/50 p-8 hover:border-emerald-500 hover:bg-slate-800 transition-all duration-300 min-h-[240px] flex flex-col items-center justify-center gap-4"
          >
            <div className="w-16 h-16 rounded-full bg-slate-700 group-hover:bg-emerald-500/20 flex items-center justify-center transition-colors">
              <Plus className="w-8 h-8 text-slate-400 group-hover:text-emerald-400 transition-colors" />
            </div>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-slate-300 group-hover:text-emerald-400 transition-colors">
                添加自定义运动
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                创建你自己的技能树
              </p>
            </div>
          </button>
        </div>
      </div>

      {showAddModal && (
        <AddCustomSportModal onClose={() => setShowAddModal(false)} />
      )}
    </div>
  );
}

interface SportCardProps {
  sport: Sport;
  progress: number;
  onClick: () => void;
}

function SportCard({ sport, progress, onClick }: SportCardProps) {
  const Icon = getIcon(sport.icon);

  return (
    <button
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl bg-slate-800 p-6 hover:bg-slate-750 transition-all duration-300 text-left min-h-[240px] flex flex-col"
      style={{
        boxShadow: `0 0 0 1px ${sport.color}20, 0 10px 40px -10px ${sport.color}30`,
      }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at 20% 20%, ${sport.color}15 0%, transparent 50%)`,
        }}
      />

      <div className="relative flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${sport.color}20` }}
          >
            <Icon className="w-7 h-7" style={{ color: sport.color }} />
          </div>
          {sport.isCustom && (
            <span className="px-2 py-1 text-xs font-medium bg-slate-700 text-slate-300 rounded-md">
              自定义
            </span>
          )}
        </div>

        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-slate-100">
          {sport.name}
        </h3>
        <p className="text-slate-400 text-sm mb-6 flex-1">
          {sport.description}
        </p>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">技能树进度</span>
            <span className="font-semibold" style={{ color: sport.color }}>
              {progress}%
            </span>
          </div>
          <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${progress}%`,
                backgroundColor: sport.color,
              }}
            />
          </div>
        </div>
      </div>
    </button>
  );
}
