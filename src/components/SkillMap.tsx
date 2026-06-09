import { useAppStore } from '@/store/useAppStore';
import { getIcon } from '@/components/icons';
import { ChevronDown, ChevronRight, Lock, Loader, CheckCircle } from 'lucide-react';
import type { Sport, SkillNode, SkillStatus, SkillCategory } from '@/types';

interface SkillMapProps {
  sport: Sport;
}

export default function SkillMap({ sport }: SkillMapProps) {
  const { updateSkillStatus, toggleCategoryCollapse, getCategoryProgress } = useAppStore();

  const handleStatusClick = (
    categoryId: string,
    skillId: string,
    currentStatus: SkillStatus
  ) => {
    const statusCycle: SkillStatus[] = ['locked', 'in-progress', 'mastered'];
    const currentIndex = statusCycle.indexOf(currentStatus);
    const nextStatus = statusCycle[(currentIndex + 1) % statusCycle.length];
    updateSkillStatus(sport.id, categoryId, skillId, nextStatus);
  };

  return (
    <div className="space-y-4">
      {sport.categories.map((category) => (
        <SkillCategorySection
          key={category.id}
          sport={sport}
          category={category}
          progress={getCategoryProgress(category)}
          onToggleCollapse={() => toggleCategoryCollapse(sport.id, category.id)}
          onStatusClick={handleStatusClick}
        />
      ))}
    </div>
  );
}

interface SkillCategorySectionProps {
  sport: Sport;
  category: SkillCategory;
  progress: number;
  onToggleCollapse: () => void;
  onStatusClick: (categoryId: string, skillId: string, status: SkillStatus) => void;
}

function SkillCategorySection({
  sport,
  category,
  progress,
  onToggleCollapse,
  onStatusClick,
}: SkillCategorySectionProps) {
  const CatIcon = getIcon(category.icon);

  return (
    <div className="bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700">
      <button
        onClick={onToggleCollapse}
        className="w-full p-5 flex items-center justify-between hover:bg-slate-700/30 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${sport.color}20` }}
          >
            <CatIcon className="w-6 h-6" style={{ color: sport.color }} />
          </div>
          <div className="text-left">
            <h3 className="text-lg font-semibold text-white">{category.name}</h3>
            <p className="text-sm text-slate-400">
              {category.skills.filter((s) => s.status === 'mastered').length} / {category.skills.length} 已掌握
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-32">
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${progress}%`,
                  backgroundColor: sport.color,
                }}
              />
            </div>
            <p className="text-right text-xs text-slate-400 mt-1">{progress}%</p>
          </div>
          {category.collapsed ? (
            <ChevronRight className="w-5 h-5 text-slate-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-400" />
          )}
        </div>
      </button>

      {!category.collapsed && (
        <div className="px-5 pb-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {category.skills.map((skill) => (
              <SkillNodeCard
                key={skill.id}
                sport={sport}
                skill={skill}
                onStatusClick={() => onStatusClick(category.id, skill.id, skill.status)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

interface SkillNodeCardProps {
  sport: Sport;
  skill: SkillNode;
  onStatusClick: () => void;
}

function SkillNodeCard({ sport, skill, onStatusClick }: SkillNodeCardProps) {
  const getStatusConfig = (status: SkillStatus) => {
    switch (status) {
      case 'locked':
        return {
          icon: Lock,
          label: '未解锁',
          bgClass: 'bg-slate-700/50',
          borderClass: 'border-slate-600',
          iconColor: 'text-slate-500',
          textColor: 'text-slate-400',
        };
      case 'in-progress':
        return {
          icon: Loader,
          label: '进行中',
          bgClass: 'bg-amber-500/10',
          borderClass: 'border-amber-500/30',
          iconColor: 'text-amber-400',
          textColor: 'text-amber-300',
        };
      case 'mastered':
        return {
          icon: CheckCircle,
          label: '已掌握',
          bgClass: 'bg-emerald-500/10',
          borderClass: 'border-emerald-500/30',
          iconColor: 'text-emerald-400',
          textColor: 'text-emerald-300',
        };
    }
  };

  const config = getStatusConfig(skill.status);
  const StatusIcon = config.icon;

  return (
    <button
      onClick={onStatusClick}
      className={`group relative p-4 rounded-xl border-2 ${config.bgClass} ${config.borderClass} hover:border-opacity-60 transition-all duration-200 text-left`}
      style={{
        boxShadow: skill.status === 'mastered' ? `0 0 20px -5px ${sport.color}40` : 'none',
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
            skill.status === 'mastered' ? '' : 'bg-slate-700/50'
          }`}
          style={{
            backgroundColor: skill.status === 'mastered' ? `${sport.color}20` : undefined,
          }}
        >
          <StatusIcon
            className={`w-5 h-5 ${config.iconColor} ${
              skill.status === 'in-progress' ? 'animate-spin' : ''
            }`}
            style={{
              color: skill.status === 'mastered' ? sport.color : undefined,
            }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className={`font-medium ${config.textColor} text-sm`}>{skill.name}</h4>
          <p className="text-xs text-slate-500 mt-1 line-clamp-2">{skill.description}</p>
          <span
            className={`inline-block mt-2 text-xs px-2 py-0.5 rounded-full ${config.bgClass} ${config.textColor}`}
          >
            {config.label}
          </span>
        </div>
      </div>

      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-gradient-to-br from-white/5 to-transparent" />
    </button>
  );
}
