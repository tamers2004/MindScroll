export interface TrendingTheme {
  id: string;
  labelEn: string;
  labelHe: string;
  /** Search keyword matched against the local catalogue (tags, titles, text). */
  query: string;
}

/**
 * Editorial "trending themes" selected from the bundled catalogue — not live
 * internet trends. Clicking a theme fills the Discover search field.
 */
export const TRENDING_THEMES: TrendingTheme[] = [
  { id: 'power', labelEn: 'Power & fear', labelHe: 'כוח ופחד', query: 'power' },
  { id: 'strategy', labelEn: 'Strategy', labelHe: 'אסטרטגיה', query: 'strategy' },
  { id: 'biases', labelEn: 'Biases & decisions', labelHe: 'הטיות והחלטות', query: 'bias' },
  { id: 'stoicism', labelEn: 'Stoicism', labelHe: 'סטואיות', query: 'stoicism' },
  { id: 'propaganda', labelEn: 'Language & propaganda', labelHe: 'שפה ותעמולה', query: 'propaganda' },
  { id: 'habits', labelEn: 'Habits & systems', labelHe: 'הרגלים ומערכות', query: 'habits' },
  { id: 'money', labelEn: 'Money & enough', labelHe: 'כסף ומספיק', query: 'money' },
  { id: 'freedom', labelEn: 'Freedom & security', labelHe: 'חירות וביטחון', query: 'freedom' },
  { id: 'science', labelEn: 'How science knows', labelHe: 'איך המדע יודע', query: 'science' },
  { id: 'judgment', labelEn: 'First impressions', labelHe: 'רושם ראשוני', query: 'judgment' },
];
