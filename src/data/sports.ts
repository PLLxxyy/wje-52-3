import type { Sport, SkillCategory } from '@/types';

const createSkills = (
  categoryId: string,
  skillNames: Array<{ name: string; desc: string; deps?: string[] }>
) =>
  skillNames.map((s, i) => ({
    id: `${categoryId}-${i}`,
    name: s.name,
    description: s.desc,
    status: 'locked' as const,
    category: categoryId,
    dependencies: s.deps,
  }));

const boulderingCategories: SkillCategory[] = [
  {
    id: 'bouldering-basic',
    name: '基础攀爬',
    icon: 'Mountain',
    collapsed: false,
    skills: createSkills('bouldering-basic', [
      { name: 'V0 完成', desc: '成功完成一条 V0 难度线路' },
      { name: 'V1 完成', desc: '成功完成一条 V1 难度线路', deps: ['bouldering-basic-0'] },
      { name: 'V2 完成', desc: '成功完成一条 V2 难度线路', deps: ['bouldering-basic-1'] },
      { name: 'V3 完成', desc: '成功完成一条 V3 难度线路', deps: ['bouldering-basic-2'] },
      { name: 'V4 完成', desc: '成功完成一条 V4 难度线路', deps: ['bouldering-basic-3'] },
    ]),
  },
  {
    id: 'bouldering-technique',
    name: '技术动作',
    icon: 'Footprints',
    collapsed: false,
    skills: createSkills('bouldering-technique', [
      { name: '脚法精准', desc: '能够精准踩点，不打滑' },
      { name: '动态动作', desc: '掌握 dyno 等动态跳跃动作' },
      { name: '仰角攀爬', desc: '能够攀爬仰角岩壁' },
      { name: '平衡技巧', desc: '在 slab 和平衡线路上稳定控制' },
      { name: '指力训练', desc: '能够使用各种指型抓握点' },
    ]),
  },
  {
    id: 'bouldering-endurance',
    name: '体能耐力',
    icon: 'Heart',
    collapsed: false,
    skills: createSkills('bouldering-endurance', [
      { name: '连续攀爬', desc: '连续完成 5 条线路不休息' },
      { name: '核心力量', desc: '能够稳定控制身体姿态' },
      { name: '耐力训练', desc: '完成 4x4 训练组' },
      { name: '爆发力', desc: '在需要爆发力的动作上表现出色' },
    ]),
  },
];

const flyFishingCategories: SkillCategory[] = [
  {
    id: 'flyfishing-basic',
    name: '基础装备',
    icon: 'Package',
    collapsed: false,
    skills: createSkills('flyfishing-basic', [
      { name: '装备选择', desc: '了解飞蝇竿、线、轮的搭配' },
      { name: '线组组装', desc: '能够正确组装飞蝇钓线组' },
      { name: '拟饵制作', desc: '能够自己绑制简单的毛钩' },
      { name: '装备保养', desc: '正确清洁和保存装备' },
    ]),
  },
  {
    id: 'flyfishing-casting',
    name: '抛投技术',
    icon: 'Target',
    collapsed: false,
    skills: createSkills('flyfishing-casting', [
      { name: '基础抛投', desc: '掌握正手抛投，距离 15 米' },
      { name: '侧抛', desc: '能够在障碍物旁侧抛' },
      { name: '反手抛投', desc: '掌握反手抛投技术' },
      { name: '精准抛投', desc: '能够精准落入 30cm 目标区域' },
      { name: '滚抛', desc: '掌握滚抛技术，适合狭小空间' },
    ]),
  },
  {
    id: 'flyfishing-knowledge',
    name: '水域知识',
    icon: 'Droplets',
    collapsed: false,
    skills: createSkills('flyfishing-knowledge', [
      { name: '鱼类识别', desc: '能够识别常见目标鱼种' },
      { name: '水文知识', desc: '了解水流、水温对鱼类的影响' },
      { name: '读水', desc: '能够找到鱼的藏匿位置' },
      { name: '季节规律', desc: '了解不同季节的钓鱼策略' },
    ]),
  },
];

const surfingCategories: SkillCategory[] = [
  {
    id: 'surfing-basic',
    name: '基础冲浪',
    icon: 'Waves',
    collapsed: false,
    skills: createSkills('surfing-basic', [
      { name: '板上平衡', desc: '能够在板上稳定站立' },
      { name: '起板', desc: '掌握标准起板动作' },
      { name: '直线滑行', desc: '能够沿浪壁直线滑行' },
      { name: '安全落水', desc: '掌握正确的落水和脱板技巧' },
    ]),
  },
  {
    id: 'surfing-maneuver',
    name: '进阶动作',
    icon: 'Zap',
    collapsed: false,
    skills: createSkills('surfing-maneuver', [
      { name: '斜跑', desc: '能够在浪壁上斜向滑行' },
      { name: 'Bottom Turn', desc: '掌握浪底转向技术' },
      { name: 'Cutback', desc: '能够完成 Cutback 动作' },
      { name: 'Off the Lip', desc: '掌握浪顶动作' },
      { name: 'Tube Ride', desc: '能够成功进入浪管' },
    ]),
  },
  {
    id: 'surfing-knowledge',
    name: '海洋知识',
    icon: 'Cloud',
    collapsed: false,
    skills: createSkills('surfing-knowledge', [
      { name: '浪况判断', desc: '能够判断浪的大小和质量' },
      { name: '潮汐知识', desc: '了解潮汐对冲浪的影响' },
      { name: '海流识别', desc: '能够识别和应对海流' },
      { name: '冲浪礼仪', desc: '了解冲浪规则和安全礼仪' },
    ]),
  },
];

const skateboardingCategories: SkillCategory[] = [
  {
    id: 'skate-basic',
    name: '基础滑行',
    icon: 'Circle',
    collapsed: false,
    skills: createSkills('skate-basic', [
      { name: '稳定滑行', desc: '能够稳定直线滑行' },
      { name: '蹬板技巧', desc: '掌握正确的蹬板发力' },
      { name: '刹车', desc: '能够用脚和尾刹安全停下' },
      { name: '转弯', desc: '掌握 Carving 和 Kickturn' },
    ]),
  },
  {
    id: 'skate-flat',
    name: '平地动作',
    icon: 'Square',
    collapsed: false,
    skills: createSkills('skate-flat', [
      { name: 'Ollie', desc: '掌握基础 Ollie 动作' },
      { name: 'Kickflip', desc: '能够完成 Kickflip' },
      { name: 'Heelflip', desc: '能够完成 Heelflip' },
      { name: 'Pop Shove-it', desc: '掌握 Pop Shove-it' },
      { name: 'Tre Flip', desc: '能够完成 360 Flip' },
    ]),
  },
  {
    id: 'skate-obstacle',
    name: '障碍物',
    icon: 'Triangle',
    collapsed: false,
    skills: createSkills('skate-obstacle', [
      { name: '50-50 Grind', desc: '能够在杆上完成 50-50' },
      { name: 'Ollie 过障碍', desc: '能够 Ollie 过立板' },
      { name: 'Ramp 滑行', desc: '在 U 池上稳定滑行' },
      { name: 'Drop in', desc: '能够从 Ramp 顶端 Drop in' },
    ]),
  },
];

const archeryCategories: SkillCategory[] = [
  {
    id: 'archery-basic',
    name: '基础动作',
    icon: 'Target',
    collapsed: false,
    skills: createSkills('archery-basic', [
      { name: '正确站姿', desc: '掌握标准射箭站姿' },
      { name: '持弓手势', desc: '正确的持弓和推弓手势' },
      { name: '勾弦', desc: '掌握正确的勾弦方法' },
      { name: '撒放', desc: '流畅的撒放动作' },
    ]),
  },
  {
    id: 'archery-accuracy',
    name: '精准度',
    icon: 'Crosshair',
    collapsed: false,
    skills: createSkills('archery-accuracy', [
      { name: '10米收黄', desc: '10米距离 6箭 300环' },
      { name: '18米收黄', desc: '18米距离 6箭 300环' },
      { name: '30米收红', desc: '30米距离 6箭 270环以上' },
      { name: '50米收红', desc: '50米距离 6箭 270环以上' },
    ]),
  },
  {
    id: 'archery-knowledge',
    name: '装备知识',
    icon: 'Settings',
    collapsed: false,
    skills: createSkills('archery-knowledge', [
      { name: '弓的调整', desc: '能够调整弓的磅数和搭箭点' },
      { name: '箭的选择', desc: '了解箭的挠度匹配' },
      { name: '装备保养', desc: '正确维护弓和箭' },
      { name: '比赛规则', desc: '了解射箭比赛规则' },
    ]),
  },
];

export const defaultSports: Sport[] = [
  {
    id: 'bouldering',
    name: '抱石',
    icon: 'Mountain',
    color: '#f59e0b',
    description: '不使用绳索，专注于技巧和力量的攀岩形式',
    categories: boulderingCategories,
  },
  {
    id: 'flyfishing',
    name: '飞蝇钓',
    icon: 'Fish',
    color: '#0ea5e9',
    description: '使用假蝇模仿昆虫，优雅的钓鱼方式',
    categories: flyFishingCategories,
  },
  {
    id: 'surfing',
    name: '冲浪',
    icon: 'Waves',
    color: '#06b6d4',
    description: '与海浪共舞，追求自由的水上运动',
    categories: surfingCategories,
  },
  {
    id: 'skateboarding',
    name: '滑板',
    icon: 'Circle',
    color: '#8b5cf6',
    description: '街头文化与运动的完美结合',
    categories: skateboardingCategories,
  },
  {
    id: 'archery',
    name: '射箭',
    icon: 'Target',
    color: '#ef4444',
    description: '古老而优雅的精准运动',
    categories: archeryCategories,
  },
];
