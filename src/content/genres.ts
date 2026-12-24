import type { Genre } from '../types';

export const GENRES: Genre[] = [
  {
    id: 'power-politics',
    slug: 'power-politics',
    nameEn: 'Power & Politics',
    nameHe: 'כוח ופוליטיקה',
    descriptionEn: 'How power is won, kept and limited — and what it does to the people who hold it.',
    descriptionHe: 'איך כוח נצבר, נשמר ומוגבל — ומה הוא עושה למי שמחזיק בו.',
    icon: 'crown',
    color: '#B45309',
  },
  {
    id: 'psychology',
    slug: 'psychology',
    nameEn: 'Psychology',
    nameHe: 'פסיכולוגיה',
    descriptionEn: 'Why we think, feel and decide the way we do — including our predictable mistakes.',
    descriptionHe: 'למה אנחנו חושבים, מרגישים ומחליטים כמו שאנחנו — כולל הטעויות הצפויות שלנו.',
    icon: 'brain',
    color: '#7C3AED',
  },
  {
    id: 'strategy',
    slug: 'strategy',
    nameEn: 'Strategy',
    nameHe: 'אסטרטגיה',
    descriptionEn: 'Planning under uncertainty, reading the board and winning without wasting strength.',
    descriptionHe: 'תכנון תחת אי־ודאות, קריאת הלוח וניצחון בלי לבזבז כוח.',
    icon: 'target',
    color: '#0F766E',
  },
  {
    id: 'philosophy',
    slug: 'philosophy',
    nameEn: 'Philosophy',
    nameHe: 'פילוסופיה',
    descriptionEn: 'Old questions about truth, justice, freedom and the good life — made practical.',
    descriptionHe: 'שאלות עתיקות על אמת, צדק, חירות וחיים טובים — בגרסה מעשית.',
    icon: 'scale',
    color: '#4338CA',
  },
  {
    id: 'history',
    slug: 'history',
    nameEn: 'History',
    nameHe: 'היסטוריה',
    descriptionEn: 'Stories from the past that explain how the present was assembled.',
    descriptionHe: 'סיפורים מהעבר שמסבירים איך ההווה נבנה.',
    icon: 'landmark',
    color: '#9A3412',
  },
  {
    id: 'geopolitics',
    slug: 'geopolitics',
    nameEn: 'Geopolitics',
    nameHe: 'גאופוליטיקה',
    descriptionEn: 'Geography, borders and rivalries: how maps shape the choices of nations.',
    descriptionHe: 'גאוגרפיה, גבולות ויריבויות: איך מפות מעצבות את הבחירות של מדינות.',
    icon: 'globe',
    color: '#1D4ED8',
  },
  {
    id: 'economics',
    slug: 'economics',
    nameEn: 'Economics',
    nameHe: 'כלכלה',
    descriptionEn: 'Incentives, markets and money — the hidden logic behind everyday choices.',
    descriptionHe: 'תמריצים, שווקים וכסף — ההיגיון הסמוי מאחורי בחירות יומיומיות.',
    icon: 'trending-up',
    color: '#047857',
  },
  {
    id: 'society-culture',
    slug: 'society-culture',
    nameEn: 'Society & Culture',
    nameHe: 'חברה ותרבות',
    descriptionEn: 'How groups, norms and stories shape what feels normal.',
    descriptionHe: 'איך קבוצות, נורמות וסיפורים קובעים מה נראה לנו נורמלי.',
    icon: 'users',
    color: '#BE123C',
  },
  {
    id: 'science-technology',
    slug: 'science-technology',
    nameEn: 'Science & Technology',
    nameHe: 'מדע וטכנולוגיה',
    descriptionEn: 'How science actually builds knowledge — and how technology reshapes us.',
    descriptionHe: 'איך המדע באמת בונה ידע — ואיך טכנולוגיה מעצבת אותנו מחדש.',
    icon: 'atom',
    color: '#0369A1',
  },
  {
    id: 'classic-literature',
    slug: 'classic-literature',
    nameEn: 'Classic Literature',
    nameHe: 'ספרות קלאסית',
    descriptionEn: 'Great stories that still ask the questions we avoid.',
    descriptionHe: 'סיפורים גדולים שעדיין שואלים את השאלות שאנחנו נמנעים מהן.',
    icon: 'book-open',
    color: '#4C1D95',
  },
  {
    id: 'leadership',
    slug: 'leadership',
    nameEn: 'Leadership',
    nameHe: 'מנהיגות',
    descriptionEn: 'Influence, responsibility and the craft of bringing people together.',
    descriptionHe: 'השפעה, אחריות ומלאכת החיבור בין אנשים.',
    icon: 'flag',
    color: '#B91C1C',
  },
  {
    id: 'personal-growth',
    slug: 'personal-growth',
    nameEn: 'Personal Growth',
    nameHe: 'צמיחה אישית',
    descriptionEn: 'Small, durable ideas for habits, resilience and a clearer mind.',
    descriptionHe: 'רעיונות קטנים ועמידים להרגלים, חוסן ובהירות מחשבתית.',
    icon: 'sprout',
    color: '#4D7C0F',
  },
];

export const GENRES_BY_ID: Record<string, Genre> = Object.fromEntries(
  GENRES.map((g) => [g.id, g]),
);

export function getGenre(id: string): Genre | undefined {
  return GENRES_BY_ID[id];
}

export function getGenreBySlug(slug: string): Genre | undefined {
  return GENRES.find((g) => g.slug === slug);
}
