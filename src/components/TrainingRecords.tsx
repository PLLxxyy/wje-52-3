import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Plus, Trash2, Calendar, Clock, MapPin, FileText, BookOpen, X } from 'lucide-react';
import type { Sport, TrainingRecord } from '@/types';

interface TrainingRecordsProps {
  sport: Sport;
}

export default function TrainingRecords({ sport }: TrainingRecordsProps) {
  const { getSportRecords, addTrainingRecord, deleteTrainingRecord } = useAppStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const records = getSportRecords(sport.id);

  const totalHours = records.reduce((sum, r) => sum + r.duration, 0) / 60;

  const getSkillName = (skillId: string): string => {
    for (const cat of sport.categories) {
      const skill = cat.skills.find((s) => s.id === skillId);
      if (skill) return skill.name;
    }
    return skillId;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">训练记录</h2>
          <p className="text-slate-400 mt-1">
            共 {records.length} 次训练 · 累计 {totalHours.toFixed(1)} 小时
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-5 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-medium transition-colors"
        >
          <Plus className="w-5 h-5" />
          记录训练
        </button>
      </div>

      {records.length === 0 ? (
        <div className="text-center py-12 bg-slate-800/30 rounded-2xl border border-dashed border-slate-600">
          <Calendar className="w-12 h-12 text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400">还没有训练记录</p>
          <p className="text-slate-500 text-sm mt-1">点击上方按钮开始记录你的第一次训练吧</p>
        </div>
      ) : (
        <div className="space-y-4">
          {records.map((record) => (
            <TrainingRecordCard
              key={record.id}
              record={record}
              getSkillName={getSkillName}
              sportColor={sport.color}
              onDelete={() => deleteTrainingRecord(record.id)}
            />
          ))}
        </div>
      )}

      {showAddModal && (
        <AddTrainingModal
          sport={sport}
          onClose={() => setShowAddModal(false)}
          onSubmit={(data) => {
            addTrainingRecord(data);
            setShowAddModal(false);
          }}
        />
      )}
    </div>
  );
}

interface TrainingRecordCardProps {
  record: TrainingRecord;
  getSkillName: (id: string) => string;
  sportColor: string;
  onDelete: () => void;
}

function TrainingRecordCard({ record, getSkillName, sportColor, onDelete }: TrainingRecordCardProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  return (
    <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700 hover:border-slate-600 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-4 flex-wrap mb-3">
            <div className="flex items-center gap-2 text-slate-300">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">{record.date}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Clock className="w-4 h-4" />
              <span className="text-sm">{record.duration} 分钟</span>
            </div>
            {record.location && (
              <div className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{record.location}</span>
              </div>
            )}
          </div>

          {record.content && (
            <div className="mb-3">
              <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                <FileText className="w-3 h-3" />
                训练内容
              </div>
              <p className="text-white text-sm">{record.content}</p>
            </div>
          )}

          {record.notes && (
            <div className="mb-3">
              <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                <BookOpen className="w-3 h-3" />
                心得
              </div>
              <p className="text-slate-300 text-sm">{record.notes}</p>
            </div>
          )}

          {record.skillIds.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {record.skillIds.map((skillId) => (
                <span
                  key={skillId}
                  className="px-2 py-1 text-xs rounded-md"
                  style={{ backgroundColor: `${sportColor}20`, color: sportColor }}
                >
                  {getSkillName(skillId)}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col items-end gap-2">
          {showDeleteConfirm ? (
            <div className="flex items-center gap-2">
              <button
                onClick={onDelete}
                className="px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white text-xs rounded-lg transition-colors"
              >
                确认删除
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white text-xs rounded-lg transition-colors"
              >
                取消
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

interface AddTrainingModalProps {
  sport: Sport;
  onClose: () => void;
  onSubmit: (data: Omit<TrainingRecord, 'id' | 'createdAt'>) => void;
}

function AddTrainingModal({ sport, onClose, onSubmit }: AddTrainingModalProps) {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [duration, setDuration] = useState('60');
  const [location, setLocation] = useState('');
  const [content, setContent] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const toggleSkill = (skillId: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skillId) ? prev.filter((id) => id !== skillId) : [...prev, skillId]
    );
  };

  const handleSubmit = () => {
    if (!date || !duration) {
      alert('请填写日期和时长');
      return;
    }

    onSubmit({
      sportId: sport.id,
      date,
      duration: parseInt(duration, 10),
      location,
      content,
      notes,
      skillIds: selectedSkills,
    });
  };

  const allSkills = sport.categories.flatMap((cat) => cat.skills);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <h2 className="text-2xl font-bold text-white">记录训练</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                训练日期 *
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                训练时长 (分钟) *
              </label>
              <input
                type="number"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                min="1"
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              训练地点
            </label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="例如：XX攀岩馆、XX海滩..."
                className="w-full pl-12 pr-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              训练内容
            </label>
            <div className="relative">
              <FileText className="absolute left-4 top-4 w-5 h-5 text-slate-500" />
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="今天训练了哪些内容？完成了什么目标？"
                rows={3}
                className="w-full pl-12 pr-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              训练心得
            </label>
            <div className="relative">
              <BookOpen className="absolute left-4 top-4 w-5 h-5 text-slate-500" />
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="有什么感悟？下次需要改进什么？"
                rows={3}
                className="w-full pl-12 pr-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              关联技能 (可多选)
            </label>
            <div className="max-h-48 overflow-y-auto space-y-2 p-3 bg-slate-700/50 rounded-xl border border-slate-600">
              {sport.categories.map((category) => (
                <div key={category.id} className="mb-3 last:mb-0">
                  <p className="text-xs text-slate-400 mb-2 px-1">{category.name}</p>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <button
                        key={skill.id}
                        onClick={() => toggleSkill(skill.id)}
                        className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                          selectedSkills.includes(skill.id)
                            ? 'text-white'
                            : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
                        }`}
                        style={{
                          backgroundColor: selectedSkills.includes(skill.id)
                            ? sport.color
                            : undefined,
                        }}
                      >
                        {skill.name}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              {allSkills.length === 0 && (
                <p className="text-slate-500 text-sm text-center py-2">暂无技能可关联</p>
              )}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-slate-700 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-medium transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-medium transition-colors"
          >
            保存记录
          </button>
        </div>
      </div>
    </div>
  );
}
