import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { getIcon, iconMap } from '@/components/icons';
import { X, Plus, Trash2 } from 'lucide-react';
import type { SkillCategory } from '@/types';

interface AddCustomSportModalProps {
  onClose: () => void;
}

const colorOptions = [
  '#f59e0b',
  '#0ea5e9',
  '#06b6d4',
  '#8b5cf6',
  '#ef4444',
  '#10b981',
  '#f97316',
  '#ec4899',
];

const iconOptions = Object.keys(iconMap).filter(
  (key) => !['ChevronDown', 'ChevronRight', 'Lock', 'Loader', 'CheckCircle', 'Plus', 'Trash2', 'ArrowLeft', 'PlusCircle', 'X', 'Sparkles'].includes(key)
);

export default function AddCustomSportModal({ onClose }: AddCustomSportModalProps) {
  const addCustomSport = useAppStore((state) => state.addCustomSport);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState(iconOptions[0]);
  const [color, setColor] = useState(colorOptions[0]);
  const [categories, setCategories] = useState<SkillCategory[]>([
    {
      id: 'custom-cat-1',
      name: '基础技能',
      icon: 'Home',
      collapsed: false,
      skills: [
        { id: 'custom-skill-1', name: '', description: '', status: 'locked', category: 'custom-cat-1' },
      ],
    },
  ]);

  const addCategory = () => {
    const newCatId = `custom-cat-${Date.now()}`;
    setCategories([
      ...categories,
      {
        id: newCatId,
        name: '',
        icon: 'Star',
        collapsed: false,
        skills: [{ id: `custom-skill-${Date.now()}`, name: '', description: '', status: 'locked', category: newCatId }],
      },
    ]);
  };

  const removeCategory = (catId: string) => {
    if (categories.length <= 1) return;
    setCategories(categories.filter((c) => c.id !== catId));
  };

  const updateCategory = (catId: string, field: keyof SkillCategory, value: string) => {
    setCategories(
      categories.map((c) => (c.id === catId ? { ...c, [field]: value } : c))
    );
  };

  const addSkill = (catId: string) => {
    const newSkillId = `custom-skill-${Date.now()}`;
    setCategories(
      categories.map((c) =>
        c.id === catId
          ? {
              ...c,
              skills: [
                ...c.skills,
                { id: newSkillId, name: '', description: '', status: 'locked', category: catId },
              ],
            }
          : c
      )
    );
  };

  const removeSkill = (catId: string, skillId: string) => {
    setCategories(
      categories.map((c) =>
        c.id === catId
          ? { ...c, skills: c.skills.filter((s) => s.id !== skillId) }
          : c
      )
    );
  };

  const updateSkill = (
    catId: string,
    skillId: string,
    field: 'name' | 'description',
    value: string
  ) => {
    setCategories(
      categories.map((c) =>
        c.id === catId
          ? {
              ...c,
              skills: c.skills.map((s) =>
                s.id === skillId ? { ...s, [field]: value } : s
              ),
            }
          : c
      )
    );
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      alert('请输入运动名称');
      return;
    }

    const validCategories = categories
      .filter((c) => c.name.trim())
      .map((c) => ({
        ...c,
        skills: c.skills.filter((s) => s.name.trim()),
      }))
      .filter((c) => c.skills.length > 0);

    if (validCategories.length === 0) {
      alert('请至少添加一个分类和一个技能');
      return;
    }

    addCustomSport({
      name: name.trim(),
      description: description.trim() || '自定义运动',
      icon,
      color,
      categories: validCategories,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-slate-800 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <h2 className="text-2xl font-bold text-white">添加自定义运动</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                运动名称 *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="例如：潜水、骑行..."
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                描述
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="简短描述这项运动"
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                选择图标
              </label>
              <div className="grid grid-cols-8 gap-2 p-3 bg-slate-700 rounded-xl">
                {iconOptions.slice(0, 24).map((iconName) => {
                  const IconComp = getIcon(iconName);
                  return (
                    <button
                      key={iconName}
                      onClick={() => setIcon(iconName)}
                      className={`p-2 rounded-lg transition-all ${
                        icon === iconName
                          ? 'bg-emerald-500 text-white'
                          : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
                      }`}
                      title={iconName}
                    >
                      <IconComp className="w-4 h-4" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                选择颜色
              </label>
              <div className="grid grid-cols-8 gap-2 p-3 bg-slate-700 rounded-xl">
                {colorOptions.map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    className={`w-8 h-8 rounded-full transition-all ${
                      color === c ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-700 scale-110' : ''
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">技能树分类</h3>
              <button
                onClick={addCategory}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm font-medium transition-colors"
              >
                <Plus className="w-4 h-4" />
                添加分类
              </button>
            </div>

            {categories.map((category, catIndex) => (
              <div
                key={category.id}
                className="p-4 bg-slate-700/50 rounded-xl border border-slate-600"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${color}20` }}
                  >
                    {(() => {
                      const CatIcon = getIcon(category.icon);
                      return <CatIcon className="w-5 h-5" style={{ color }} />;
                    })()}
                  </div>
                  <input
                    type="text"
                    value={category.name}
                    onChange={(e) => updateCategory(category.id, 'name', e.target.value)}
                    placeholder={`分类 ${catIndex + 1} 名称`}
                    className="flex-1 px-3 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  {categories.length > 1 && (
                    <button
                      onClick={() => removeCategory(category.id)}
                      className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="space-y-2 ml-13">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.id} className="flex items-center gap-2">
                      <span className="text-slate-500 text-sm w-6 flex-shrink-0">
                        {skillIndex + 1}.
                      </span>
                      <input
                        type="text"
                        value={skill.name}
                        onChange={(e) => updateSkill(category.id, skill.id, 'name', e.target.value)}
                        placeholder="技能名称"
                        className="flex-1 px-3 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                      />
                      <input
                        type="text"
                        value={skill.description}
                        onChange={(e) => updateSkill(category.id, skill.id, 'description', e.target.value)}
                        placeholder="技能描述（可选）"
                        className="flex-1 px-3 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                      />
                      {category.skills.length > 1 && (
                        <button
                          onClick={() => removeSkill(category.id, skill.id)}
                          className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}

                  <button
                    onClick={() => addSkill(category.id)}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-colors w-full justify-center"
                  >
                    <Plus className="w-4 h-4" />
                    添加技能
                  </button>
                </div>
              </div>
            ))}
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
            创建运动
          </button>
        </div>
      </div>
    </div>
  );
}
