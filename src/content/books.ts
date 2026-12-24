import type { Book } from '../types';

/**
 * Editorial note: all descriptions and "why it matters" texts are original
 * MindScroll summaries written for this app — they are not quotations from
 * the works. Public-domain status refers to the original work in the U.S.;
 * modern books are included as original summaries only, without excerpts.
 */
export const BOOKS: Book[] = [
  {
    id: 'the-prince',
    titleEn: 'The Prince',
    titleHe: 'הנסיך',
    authorEn: 'Niccolò Machiavelli',
    authorHe: 'ניקולו מקיאוולי',
    descriptionEn:
      'A short, unsettling handbook on political power, written in 1513 by a Florentine diplomat. It examines how rulers actually gain and keep authority, rather than how they ought to behave.',
    descriptionHe:
      'מדריך קצר ולא נוח על פוליטיקה וכוח, שנכתב ב־1513 בידי דיפלומט פלורנטיני. הוא בוחן איך שליטים באמת צוברים כוח ושומרים עליו, ולא איך הם אמורים להתנהג.',
    whyItMattersEn:
      'It separates the morality of private life from the logic of public power, and forces readers to see politics as it is, not only as they wish it were.',
    whyItMattersHe:
      'הוא מפריד בין המוסר של החיים הפרטיים לבין ההיגיון של הכוח הציבורי, ומכריח את הקורא לראות פוליטיקה כפי שהיא, לא רק כפי שהיה רוצה שתהיה.',
    genreIds: ['power-politics', 'leadership', 'philosophy'],
    publicationYear: 1532,
    isPublicDomain: true,
    coverKey: 'crimson',
    themesEn: ['Power', 'Realism', 'Fortune', 'Statecraft'],
    themesHe: ['כוח', 'ריאליזם', 'מזל', 'אמנות השלטון'],
  },
  {
    id: 'nineteen-eighty-four',
    titleEn: 'Nineteen Eighty-Four',
    titleHe: '1984',
    authorEn: 'George Orwell',
    authorHe: 'ג׳ורג׳ אורוול',
    descriptionEn:
      'A dystopian novel about a state that controls language, memory and truth. Originally published in 1949; this app offers original summaries and discussion prompts only.',
    descriptionHe:
      'רומן דיסטופי על מדינה ששולטת בשפה, בזיכרון ובאמת. פורסם במקור ב־1949; האפליקציה מציעה תקצירים מקוריים ושאלות לדיון בלבד.',
    whyItMattersEn:
      'Its vocabulary — doublethink, Newspeak, Big Brother — has become a shared language for talking about propaganda and surveillance.',
    whyItMattersHe:
      'אוצר המילים שלו — חשיבה כפולה, ניו־ספיק, האח הגדול — הפך לשפה משותפת לשיחה על תעמולה ומעקב.',
    genreIds: ['power-politics', 'classic-literature', 'geopolitics', 'society-culture'],
    publicationYear: 1949,
    isPublicDomain: false,
    coverKey: 'slate',
    themesEn: ['Authoritarianism', 'Language', 'Truth', 'Surveillance'],
    themesHe: ['סמכותנות', 'שפה', 'אמת', 'מעקב'],
  },
  {
    id: 'animal-farm',
    titleEn: 'Animal Farm',
    titleHe: 'חוות החיות',
    authorEn: 'George Orwell',
    authorHe: 'ג׳ורג׳ אורוול',
    descriptionEn:
      'A short allegorical novel from 1945 in which farm animals overthrow their owner and build a new society — only to watch its ideals slowly erode. Original summary only.',
    descriptionHe:
      'נובלה אלגורית קצרה מ־1945 שבה חיות חווה מפילות את בעליהן ובונות חברה חדשה — רק כדי לראות את האידיאלים שלה נשחקים לאט. תקציר מקורי בלבד.',
    whyItMattersEn:
      'It shows how revolutions can reproduce the very hierarchies they promised to destroy, and how language is rewritten to make that feel normal.',
    whyItMattersHe:
      'הוא מראה איך מהפכות משחזרות את אותן היררכיות שהבטיחו להרוס, ואיך השפה מנוסחת מחדש כדי לגרום לזה להיראות נורמלי.',
    genreIds: ['power-politics', 'classic-literature', 'history'],
    publicationYear: 1945,
    isPublicDomain: false,
    coverKey: 'olive',
    themesEn: ['Power', 'Propaganda', 'Equality', 'Corruption'],
    themesHe: ['כוח', 'תעמולה', 'שוויון', 'שחיתות'],
  },
  {
    id: 'meditations',
    titleEn: 'Meditations',
    titleHe: 'מדיטציות',
    authorEn: 'Marcus Aurelius',
    authorHe: 'מרקוס אורליוס',
    descriptionEn:
      'Private notes kept by a Roman emperor on duty, self-control and mortality. Never intended for publication, which is exactly why they feel so direct.',
    descriptionHe:
      'רשימות פרטיות של קיסר רומי על חובה, שליטה עצמית ומוות. הן לא נועדו לפרסום — ובדיוק בגלל זה הן מרגישות כל כך ישירות.',
    whyItMattersEn:
      'It turns Stoic philosophy into a daily practice: notice what you can control, and stop negotiating with what you cannot.',
    whyItMattersHe:
      'הוא הופך את הפילוסופיה הסטואית לתרגול יומיומי: לזהות מה בשליטתך, ולהפסיק להתמקח עם מה שלא.',
    genreIds: ['philosophy', 'personal-growth', 'leadership'],
    publicationYear: 180,
    isPublicDomain: true,
    coverKey: 'sand',
    themesEn: ['Stoicism', 'Self-control', 'Impermanence', 'Duty'],
    themesHe: ['סטואיות', 'שליטה עצמית', 'ארעיות', 'חובה'],
  },
  {
    id: 'art-of-war',
    titleEn: 'The Art of War',
    titleHe: 'אמנות המלחמה',
    authorEn: 'Sun Tzu',
    authorHe: 'סון צו',
    descriptionEn:
      'Thirteen short chapters on conflict and planning, attributed to an ancient Chinese strategist. Public domain; the classic English translation is by Lionel Giles (1910).',
    descriptionHe:
      'שלושה־עשר פרקים קצרים על קונפליקט ותכנון, המיוחסים לאסטרטג סיני קדום. יצירה בנחלת הכלל; התרגום הקלאסי לאנגלית הוא של ליונל גיילס (1910).',
    whyItMattersEn:
      'Its core lesson — shape the situation before you fight — applies far beyond the battlefield, from negotiations to everyday planning.',
    whyItMattersHe:
      'השיעור המרכזי שלו — לעצב את המציאות לפני הקרב — רלוונטי הרבה מעבר לשדה הקרב, ממשא ומתן ועד תכנון יומיומי.',
    genreIds: ['strategy', 'leadership', 'history'],
    publicationYear: -500,
    isPublicDomain: true,
    coverKey: 'jade',
    themesEn: ['Strategy', 'Deception', 'Preparation', 'Restraint'],
    themesHe: ['אסטרטגיה', 'הטעיה', 'היערכות', 'איפוק'],
  },
  {
    id: 'republic',
    titleEn: 'The Republic',
    titleHe: 'המדינה',
    authorEn: 'Plato',
    authorHe: 'אפלטון',
    descriptionEn:
      'A philosophical dialogue about justice, education and the ideal city. Socrates asks what makes a society fair — and what makes a soul just.',
    descriptionHe:
      'דיאלוג פילוסופי על צדק, חינוך והעיר האידיאלית. סוקרטס שואל מה הופך חברה לצודקת — ומה הופך נפש לצודקת.',
    whyItMattersEn:
      'It gave Western thought its most enduring images of knowledge and power, including the cave and the ring of invisibility.',
    whyItMattersHe:
      'הוא העניק למחשבה המערבית את הדימויים העמידים ביותר של ידע וכוח, ובהם מערת אפלטון וטבעת ההיעלמות.',
    genreIds: ['philosophy', 'power-politics'],
    publicationYear: -375,
    isPublicDomain: true,
    coverKey: 'indigo',
    themesEn: ['Justice', 'Knowledge', 'Education', 'The Good'],
    themesHe: ['צדק', 'ידע', 'חינוך', 'הטוב'],
  },
  {
    id: 'social-contract',
    titleEn: 'The Social Contract',
    titleHe: 'האמנה החברתית',
    authorEn: 'Jean-Jacques Rousseau',
    authorHe: 'ז׳אן־ז׳אק רוסו',
    descriptionEn:
      'A 1762 argument that legitimate authority must rest on the general will of the people. Its famous opening declares that humans are born free yet everywhere in chains.',
    descriptionHe:
      'טענה מ־1762 שלפיה סמכות לגיטימית חייבת להישען על הרצון הכללי של העם. פתיחתו המפורסמת מכריזה שאדם נולד חופשי ובכל מקום הוא כבול בשלשלאות.',
    whyItMattersEn:
      'It reframed government as a mutual agreement rather than a birthright, inspiring modern democratic theory.',
    whyItMattersHe:
      'הוא הגדיר מחדש את הממשל כהסכם הדדי ולא כזכות לידה, והעניק השראה לתיאוריה הדמוקרטית המודרנית.',
    genreIds: ['philosophy', 'power-politics', 'society-culture'],
    publicationYear: 1762,
    isPublicDomain: true,
    coverKey: 'plum',
    themesEn: ['Freedom', 'Legitimacy', 'General will', 'Citizenship'],
    themesHe: ['חירות', 'לגיטימיות', 'רצון כללי', 'אזרחות'],
  },
  {
    id: 'psychology-of-money',
    titleEn: 'The Psychology of Money',
    titleHe: 'הפסיכולוגיה של הכסף',
    authorEn: 'Morgan Housel',
    authorHe: 'מורגן האוסל',
    descriptionEn:
      'A 2020 collection of short lessons on how people actually behave with money. Featured here as an original summary; the book itself is copyrighted.',
    descriptionHe:
      'אוסף משנת 2020 של שיעורים קצרים על הדרך שבה אנשים באמת מתנהגים עם כסף. מוצג כאן כתקציר מקורי; הספר עצמו מוגן בזכויות יוצרים.',
    whyItMattersEn:
      'It treats financial success as a behavioral skill — patience, humility and room for error — rather than a math problem.',
    whyItMattersHe:
      'הוא מתייחס להצלחה כלכלית ככישור התנהגותי — סבלנות, ענווה ומרווח לטעויות — ולא כבעיה מתמטית.',
    genreIds: ['economics', 'personal-growth', 'psychology'],
    publicationYear: 2020,
    isPublicDomain: false,
    coverKey: 'forest',
    themesEn: ['Money', 'Behavior', 'Luck', 'Enough'],
    themesHe: ['כסף', 'התנהגות', 'מזל', 'מספיק'],
  },
  {
    id: 'thinking-fast-and-slow',
    titleEn: 'Thinking, Fast and Slow',
    titleHe: 'לחשוב מהר, לחשוב לאט',
    authorEn: 'Daniel Kahneman',
    authorHe: 'דניאל כהנמן',
    descriptionEn:
      'A 2011 synthesis of decades of research on judgment and decision-making. Original summary only; no passages are reproduced.',
    descriptionHe:
      'סינתזה משנת 2011 של עשרות שנות מחקר על שיפוט וקבלת החלטות. תקציר מקורי בלבד; אין בו קטעים מהספר.',
    whyItMattersEn:
      'It popularized the two-system picture of the mind and showed how biases quietly steer our choices.',
    whyItMattersHe:
      'הוא הנגיש את תמונת שני המערכות של התודעה והראה איך הטיות מכוונות בשקט את הבחירות שלנו.',
    genreIds: ['psychology', 'economics', 'science-technology'],
    publicationYear: 2011,
    isPublicDomain: false,
    coverKey: 'ocean',
    themesEn: ['Judgment', 'Biases', 'Decision-making', 'Heuristics'],
    themesHe: ['שיפוט', 'הטיות', 'קבלת החלטות', 'היוריסטיקות'],
  },
  {
    id: 'sapiens',
    titleEn: 'Sapiens: A Brief History of Humankind',
    titleHe: 'קיצור תולדות האנושות',
    authorEn: 'Yuval Noah Harari',
    authorHe: 'יובל נח הררי',
    descriptionEn:
      'A 2011 broad history arguing that shared stories — money, nations, religions — let strangers cooperate at scale. Original summary only.',
    descriptionHe:
      'היסטוריה רחבת היקף מ־2011 הטוענת שסיפורים משותפים — כסף, מדינות, דתות — מאפשרים לזרים לשתף פעולה בקנה מידה גדול. תקציר מקורי בלבד.',
    whyItMattersEn:
      'It offers a memorable framework for thinking about how fictions become forces in human life.',
    whyItMattersHe:
      'הוא מציע מסגרת זיכרון לחשיבה על איך בדיות הופכות לכוחות בחיי האדם.',
    genreIds: ['history', 'science-technology', 'society-culture'],
    publicationYear: 2011,
    isPublicDomain: false,
    coverKey: 'clay',
    themesEn: ['Shared fictions', 'Cooperation', 'Revolution', 'Story'],
    themesHe: ['בדיות משותפות', 'שיתוף פעולה', 'מהפכה', 'סיפור'],
  },
  {
    id: 'pride-and-prejudice',
    titleEn: 'Pride and Prejudice',
    titleHe: 'גאווה ודעה קדומה',
    authorEn: 'Jane Austen',
    authorHe: 'ג׳יין אוסטן',
    descriptionEn:
      'An 1813 novel of manners about first impressions, class and self-knowledge. Public domain.',
    descriptionHe:
      'רומן מנהגים מ־1813 על רושם ראשוני, מעמד והכרה עצמית. יצירה בנחלת הכלל.',
    whyItMattersEn:
      'Its sharp comedy shows how quickly we judge others — and how slowly we revise our own self-image.',
    whyItMattersHe:
      'הקומדיה החדה שלו מראה כמה מהר אנחנו שופטים אחרים — וכמה לאט אנחנו מתקנים את הדימוי שלנו על עצמנו.',
    genreIds: ['classic-literature', 'society-culture'],
    publicationYear: 1813,
    isPublicDomain: true,
    coverKey: 'rose',
    themesEn: ['Prejudice', 'Class', 'Marriage', 'Self-knowledge'],
    themesHe: ['דעה קדומה', 'מעמד', 'נישואין', 'הכרה עצמית'],
  },
  {
    id: 'crime-and-punishment',
    titleEn: 'Crime and Punishment',
    titleHe: 'הפשע והעונש',
    authorEn: 'Fyodor Dostoevsky',
    authorHe: 'פיודור דוסטויבסקי',
    descriptionEn:
      'An 1866 novel about a poor student who convinces himself that an extraordinary man may transgress moral law — and then must live with it.',
    descriptionHe:
      'רומן מ־1866 על סטודנט עני המשכנע את עצמו שאדם יוצא דופן רשאי לעבור על החוק המוסרי — ואז נאלץ לחיות עם זה.',
    whyItMattersEn:
      'It turns a philosophical idea about exceptional people into a psychological nightmare, testing whether logic can justify cruelty.',
    whyItMattersHe:
      'הוא הופך רעיון פילוסופי על אנשים יוצאי דופן לסיוט פסיכולוגי, ובוחן אם ההיגיון יכול להצדיק אכזריות.',
    genreIds: ['classic-literature', 'philosophy', 'psychology'],
    publicationYear: 1866,
    isPublicDomain: true,
    coverKey: 'ink',
    themesEn: ['Guilt', 'Conscience', 'Justification', 'Redemption'],
    themesHe: ['אשמה', 'מצפון', 'הצדקה', 'גאולה'],
  },
  {
    id: 'odyssey',
    titleEn: 'The Odyssey',
    titleHe: 'האודיסאה',
    authorEn: 'Homer',
    authorHe: 'הומרוס',
    descriptionEn:
      'An ancient Greek epic following Odysseus on his long, hazardous journey home from Troy. Public domain.',
    descriptionHe:
      'אפוס יווני קדום המתאר את מסעו הארוך והמסוכן של אודיסאוס הביתה מטרויה. יצירה בנחלת הכלל.',
    whyItMattersEn:
      'It is one of the oldest stories about something we still struggle with: the difference between returning and belonging.',
    whyItMattersHe:
      'זהו אחד הסיפורים העתיקים ביותר על משהו שאנחנו עדיין מתקשים בו: ההבדל בין לחזור לבית לבין להשתייך אליו.',
    genreIds: ['classic-literature', 'history'],
    publicationYear: -800,
    isPublicDomain: true,
    coverKey: 'aegean',
    themesEn: ['Homecoming', 'Endurance', 'Hospitality', 'Identity'],
    themesHe: ['שיבה הביתה', 'עמידות', 'הכנסת אורחים', 'זהות'],
  },
  {
    id: 'wealth-of-nations',
    titleEn: 'The Wealth of Nations',
    titleHe: 'עושר העמים',
    authorEn: 'Adam Smith',
    authorHe: 'אדם סמית',
    descriptionEn:
      'The 1776 founding text of modern economics, examining markets, specialization and the division of labor. Public domain.',
    descriptionHe:
      'טקסט היסוד של הכלכלה המודרנית מ־1776, הדן בשווקים, בהתמחות ובחלוקת העבודה. יצירה בנחלת הכלל.',
    whyItMattersEn:
      'It explained how millions of small, self-interested decisions can coordinate production across a whole society.',
    whyItMattersHe:
      'הוא הסביר איך מיליוני החלטות קטנות ומונעות מאינטרס עצמי יכולות לתאם ייצור בכל חברה שלמה.',
    genreIds: ['economics', 'society-culture', 'history'],
    publicationYear: 1776,
    isPublicDomain: true,
    coverKey: 'brass',
    themesEn: ['Division of labor', 'Markets', 'Trade', 'Prosperity'],
    themesHe: ['חלוקת עבודה', 'שווקים', 'סחר', 'שגשוג'],
  },
  {
    id: 'histories',
    titleEn: 'The Histories',
    titleHe: 'היסטוריות',
    authorEn: 'Herodotus',
    authorHe: 'הרודוטוס',
    descriptionEn:
      'An ancient Greek inquiry into the Persian Wars and the peoples around the Mediterranean. Herodotus is often called the first historian.',
    descriptionHe:
      'מחקר יווני קדום על מלחמות פרס ועמיו של אגן הים התיכון. הרודוטוס מכונה לעיתים האב של ההיסטוריה.',
    whyItMattersEn:
      'It models curiosity over certainty: gathering competing accounts and asking why people remember events differently.',
    whyItMattersHe:
      'הוא מציג סקרנות לפני ודאות: אוסף גרסאות מתחרות ושואל למה אנשים זוכרים מאורעות אחרת.',
    genreIds: ['history', 'geopolitics', 'society-culture'],
    publicationYear: -430,
    isPublicDomain: true,
    coverKey: 'terracotta',
    themesEn: ['Inquiry', 'Empire', 'Custom', 'Memory'],
    themesHe: ['חקירה', 'אימפריה', 'מנהג', 'זיכרון'],
  },
  {
    id: 'book-of-five-rings',
    titleEn: 'The Book of Five Rings',
    titleHe: 'ספר חמשת הטבעות',
    authorEn: 'Miyamoto Musashi',
    authorHe: 'מיאמוטו מוסאשי',
    descriptionEn:
      'A compact treatise on swordsmanship and strategy, written around 1645 by a legendary Japanese swordsman. Public domain.',
    descriptionHe:
      'חיבור תמציתי על סיוף ואסטרטגיה, שנכתב סביב 1645 בידי סייף יפני אגדי. יצירה בנחלת הכלל.',
    whyItMattersEn:
      'Its advice on posture, timing and learning by practice reads like a manual for calm decision-making under pressure.',
    whyItMattersHe:
      'העצות שלו על יציבה, תזמון ולמידה מתוך תרגול נקראות כמו מדריך לקבלת החלטות רגועה תחת לחץ.',
    genreIds: ['strategy', 'philosophy', 'personal-growth'],
    publicationYear: 1645,
    isPublicDomain: true,
    coverKey: 'sumi',
    themesEn: ['Timing', 'Discipline', 'Presence', 'Mastery'],
    themesHe: ['תזמון', 'משמעת', 'נוכחות', 'שליטה'],
  },
  {
    id: 'how-to-win-friends',
    titleEn: 'How to Win Friends and Influence People',
    titleHe: 'איך לרכוש ידידים והשפעה',
    authorEn: 'Dale Carnegie',
    authorHe: 'דייל קרנגי',
    descriptionEn:
      'A 1936 classic of practical people skills: listen, show genuine interest and avoid winning arguments at the cost of relationships. Original summary only.',
    descriptionHe:
      'קלאסיקה מ־1936 בכישורים בין־אישיים מעשיים: להקשיב, לגלות עניין אמיתי ולהימנע מניצחון בוויכוח במחיר היחסים. תקציר מקורי בלבד.',
    whyItMattersEn:
      'It makes the case that influence usually comes from making others feel understood, not from being impressive.',
    whyItMattersHe:
      'הוא טוען שהשפעה מגיעה בדרך כלל מכך שגורמים לאחרים להרגיש מובנים, לא מכך שמרשימים אותם.',
    genreIds: ['personal-growth', 'psychology', 'leadership'],
    publicationYear: 1936,
    isPublicDomain: false,
    coverKey: 'sunrise',
    themesEn: ['Listening', 'Empathy', 'Influence', 'Relationships'],
    themesHe: ['הקשבה', 'אמפתיה', 'השפעה', 'יחסים'],
  },
  {
    id: 'atomic-habits',
    titleEn: 'Atomic Habits',
    titleHe: 'הרגלים אטומיים',
    authorEn: 'James Clear',
    authorHe: 'ג׳יימס קליר',
    descriptionEn:
      'A 2018 book on how small systems and repeated cues shape lasting behavior change. Original summary only.',
    descriptionHe:
      'ספר מ־2018 על האופן שבו מערכות קטנות ורמזים חוזרים מעצבים שינוי התנהגות מתמשך. תקציר מקורי בלבד.',
    whyItMattersEn:
      'It shifts the question from “how motivated are you?” to “how is your environment designed?”',
    whyItMattersHe:
      'הוא מעביר את השאלה מ״כמה את/ה מונע/ת?״ ל״איך הסביבה שלך מעוצבת?״.',
    genreIds: ['personal-growth', 'psychology'],
    publicationYear: 2018,
    isPublicDomain: false,
    coverKey: 'mint',
    themesEn: ['Habits', 'Systems', 'Identity', 'Environment'],
    themesHe: ['הרגלים', 'מערכות', 'זהות', 'סביבה'],
  },
  {
    id: 'leviathan',
    titleEn: 'Leviathan',
    titleHe: 'לוייתן',
    authorEn: 'Thomas Hobbes',
    authorHe: 'תומאס הובס',
    descriptionEn:
      'A 1651 work of political philosophy arguing for a strong sovereign as the way out of the chaotic “state of nature.” Public domain.',
    descriptionHe:
      'יצירת פילוסופיה פוליטית מ־1651 המצדדת בריבון חזק כמוצא ממצב הטבע הכאוטי. יצירה בנחלת הכלל.',
    whyItMattersEn:
      'It posed the social-contract question in its starkest form: what are we willing to give up for security?',
    whyItMattersHe:
      'הוא העלה את שאלת האמנה החברתית בצורתה החדה ביותר: למה אנחנו מוכנים לוותר למען ביטחון?',
    genreIds: ['philosophy', 'power-politics'],
    publicationYear: 1651,
    isPublicDomain: true,
    coverKey: 'storm',
    themesEn: ['State of nature', 'Sovereignty', 'Security', 'Contract'],
    themesHe: ['מצב הטבע', 'ריבונות', 'ביטחון', 'אמנה'],
  },
  {
    id: 'origin-of-species',
    titleEn: 'On the Origin of Species',
    titleHe: 'מוצא המינים',
    authorEn: 'Charles Darwin',
    authorHe: 'צ׳ארלס דארווין',
    descriptionEn:
      'The 1859 book that argued species change over time through natural selection. Public domain.',
    descriptionHe:
      'הספר מ־1859 שטען שמינים משתנים עם הזמן באמצעות ברירה טבעית. יצירה בנחלת הכלל.',
    whyItMattersEn:
      'It replaced a static picture of nature with a dynamic one and taught us to look for slow cumulative processes.',
    whyItMattersHe:
      'הוא החליף תמונה סטטית של הטבע בתמונה דינמית ולימד אותנו לחפש תהליכים איטיים ומצטברים.',
    genreIds: ['science-technology', 'philosophy'],
    publicationYear: 1859,
    isPublicDomain: true,
    coverKey: 'fern',
    themesEn: ['Evolution', 'Variation', 'Selection', 'Evidence'],
    themesHe: ['אבולוציה', 'שונות', 'ברירה', 'ראיות'],
  },
  {
    id: 'metamorphosis',
    titleEn: 'The Metamorphosis',
    titleHe: 'הגלגול',
    authorEn: 'Franz Kafka',
    authorHe: 'פרנץ קפקא',
    descriptionEn:
      'A 1915 novella in which a traveling salesman wakes up transformed into a giant insect. Public domain.',
    descriptionHe:
      'נובלה מ־1915 שבה סוכן נוסע מתעורר כשהוא הפך לחרק ענק. יצירה בנחלת הכלל.',
    whyItMattersEn:
      'Its surreal premise captures something ordinary: how quickly usefulness becomes the price of belonging.',
    whyItMattersHe:
      'הנחת היסוד הסוריאליסטית שלו לוכדת משהו שגרתי: כמה מהר תועלת הופכת למחיר של שייכות.',
    genreIds: ['classic-literature', 'psychology'],
    publicationYear: 1915,
    isPublicDomain: true,
    coverKey: 'bronze',
    themesEn: ['Alienation', 'Family', 'Work', 'Identity'],
    themesHe: ['ניכור', 'משפחה', 'עבודה', 'זהות'],
  },
  {
    id: 'analects',
    titleEn: 'The Analects',
    titleHe: 'המאמרות',
    authorEn: 'Confucius',
    authorHe: 'קונפוציוס',
    descriptionEn:
      'A collection of short sayings and dialogues attributed to Confucius and his students, compiled over centuries. Public domain.',
    descriptionHe:
      'אוסף פתגמים ודיאלוגים קצרים המיוחסים לקונפוציוס ולתלמידיו, שנערך במשך מאות שנים. יצירה בנחלת הכלל.',
    whyItMattersEn:
      'It links personal character to public order: a society works better when its roles are carried out with integrity.',
    whyItMattersHe:
      'הוא מקשר בין אופי אישי לסדר ציבורי: חברה מתפקדת טוב יותר כשהתפקידים בה מבוצעים ביושרה.',
    genreIds: ['philosophy', 'leadership', 'society-culture'],
    publicationYear: -400,
    isPublicDomain: true,
    coverKey: 'bamboo',
    themesEn: ['Character', 'Reciprocity', 'Tradition', 'Leadership'],
    themesHe: ['אופי', 'הדדיות', 'מסורת', 'מנהיגות'],
  },
  {
    id: 'the-crowd',
    titleEn: 'The Crowd: A Study of the Popular Mind',
    titleHe: 'ההמון: מחקר על דעת הקהל',
    authorEn: 'Gustave Le Bon',
    authorHe: 'גוסטב לה בון',
    descriptionEn:
      'An 1895 study of how people think and act differently in crowds. Public domain; written in a period-bound style, read it critically.',
    descriptionHe:
      'מחקר מ־1895 על האופן שבו אנשים חושבים ופועלים אחרת בהמון. יצירה בנחלת הכלל; כתובה בסגנון תקופתה, כדאי לקרוא אותה בביקורתיות.',
    whyItMattersEn:
      'It is an early attempt to explain group contagion — and a useful reminder to question sweeping claims about “the masses.”',
    whyItMattersHe:
      'זהו ניסיון מוקדם להסביר הידבקות קבוצתית — ותזכורת שימושית לפקפק בטענות גורפות על ״ההמונים״.',
    genreIds: ['psychology', 'society-culture', 'power-politics'],
    publicationYear: 1895,
    isPublicDomain: true,
    coverKey: 'violet',
    themesEn: ['Groups', 'Contagion', 'Public opinion', 'Leadership'],
    themesHe: ['קבוצות', 'הידבקות', 'דעת קהל', 'מנהיגות'],
  },
  {
    id: 'problems-of-philosophy',
    titleEn: 'The Problems of Philosophy',
    titleHe: 'בעיות הפילוסופיה',
    authorEn: 'Bertrand Russell',
    authorHe: 'ברטרנד ראסל',
    descriptionEn:
      'A short 1912 introduction to philosophy’s core puzzles: appearance and reality, knowledge, induction and the value of philosophy. Public domain.',
    descriptionHe:
      'מבוא קצר מ־1912 לחידות היסוד של הפילוסופיה: מראה ומציאות, ידע, אינדוקציה וערכה של הפילוסופיה. יצירה בנחלת הכלל.',
    whyItMattersEn:
      'It shows that questioning “obvious” facts is not useless wordplay — it sharpens how we think about evidence.',
    whyItMattersHe:
      'הוא מראה שהטלת ספק בעובדות ״מובנות מאליהן״ אינה משחק מילים חסר תועלת — היא מחדדת את החשיבה שלנו על ראיות.',
    genreIds: ['philosophy', 'science-technology'],
    publicationYear: 1912,
    isPublicDomain: true,
    coverKey: 'parchment',
    themesEn: ['Knowledge', 'Appearance', 'Evidence', 'Philosophy'],
    themesHe: ['ידע', 'מראה', 'ראיות', 'פילוסופיה'],
  },
];

export const BOOKS_BY_ID: Record<string, Book> = Object.fromEntries(
  BOOKS.map((b) => [b.id, b]),
);

export function getBook(id: string): Book | undefined {
  return BOOKS_BY_ID[id];
}

export function bookTitle(book: Book, language: 'en' | 'he'): string {
  return language === 'he' && book.titleHe ? book.titleHe : book.titleEn;
}

export function bookAuthor(book: Book, language: 'en' | 'he'): string {
  return language === 'he' && book.authorHe ? book.authorHe : book.authorEn;
}
