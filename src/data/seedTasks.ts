import type { Task } from '../types/task';

const offsetDate = (days: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};

export const createSeedTasks = (): Task[] => {
  const now = new Date().toISOString();

  return [
    {
      id: 'task-seed-1',
      title: 'UI/UX dizayn tizimini yakunlash',
      description:
        'Rang palitrasi, tugmalar holati, dark/light rejim tokenlari va karta komponentlarini Figma maketiga moslashtirish.',
      status: 'in_progress',
      priority: 'high',
      category: 'Dizayn',
      dueDate: offsetDate(1),
      subtasks: [
        { id: 'sub-1', title: 'Ranglar va kontrastni tekshirish', completed: true },
        { id: 'sub-2', title: 'Karta va modal animatsiyalarini sozlash', completed: true },
        { id: 'sub-3', title: 'Mobil ekranlar uchun moslashtirish', completed: false },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'task-seed-2',
      title: 'Vazifalar filtrlash va qidiruv funksiyasini yozish',
      description:
        "Status, muhimlik darajasi, kategoriya va matn bo'yicha real vaqt rejimida tezkor filtrlash tizimini qo'shish.",
      status: 'done',
      priority: 'high',
      category: 'Dasturlash',
      dueDate: offsetDate(0),
      subtasks: [
        { id: 'sub-4', title: 'Qidiruv maydoni va klaviatura yorlig‘i', completed: true },
        { id: 'sub-5', title: 'Saralash (sana va muhimlik)', completed: true },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'task-seed-3',
      title: 'React loyiha taqdimoti uchun slaydlar tayyorlash',
      description:
        'Loyiha arxitekturasi, CRUD operatsiyalari va UI/UX yechimlari haqida qisqa va tushunarli taqdimot tayyorlash.',
      status: 'todo',
      priority: 'medium',
      category: "O'qish",
      dueDate: offsetDate(3),
      subtasks: [
        { id: 'sub-6', title: 'Asosiy skrinshotlarni olish', completed: false },
        { id: 'sub-7', title: 'Texnologiyalar qismini yozish', completed: false },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'task-seed-4',
      title: "Jamoa bilan haftalik sprint uchrashuvi",
      description:
        "O'tgan hafta bajarilgan vazifalarni ko'rib chiqish va keyingi bosqich rejalarini belgilash.",
      status: 'todo',
      priority: 'high',
      category: 'Ish',
      dueDate: offsetDate(-1),
      subtasks: [],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'task-seed-5',
      title: "Drag-and-drop Kanban doskasini testdan o'tkazish",
      description:
        "Vazifalarni ustunlar orasida sichqoncha bilan sudrab o'tkazish va localStorage saqlanishini tekshirish.",
      status: 'in_progress',
      priority: 'medium',
      category: 'Dasturlash',
      dueDate: offsetDate(2),
      subtasks: [
        { id: 'sub-8', title: "Ustunga tashlash (drop) animatsiyasi", completed: true },
        { id: 'sub-9', title: "Klaviatura va mobil uchun muqobil tugma", completed: false },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'task-seed-6',
      title: "Kitob o'qish: Refactoring UI (3-bob)",
      description:
        "Vizual iyerarxiya, bo'shliqlar (spacing) va tipografiya bo'yicha asosiy qoidalarni konspekt qilish.",
      status: 'done',
      priority: 'low',
      category: 'Shaxsiy',
      dueDate: offsetDate(5),
      subtasks: [],
      createdAt: now,
      updatedAt: now,
    },
  ];
};
