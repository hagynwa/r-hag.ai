/**
 * Needs questionnaire for the AI-agents workshop, Tzufim business community.
 *
 * One schema drives both the form (/tzufim/) and the results dashboard
 * (/tzufim/results/), so adding or editing a question here updates both.
 *
 * Answers are stored as { [question id]: value } where value is:
 *   text / textarea / single  -> string
 *   multi                     -> string[]  (+ `${id}__other` string when "other" is picked)
 *   scale                     -> number
 *   matrix                    -> Record<rowId, levelId>
 */

/**
 * Google Apps Script web-app URL that receives answers (see tools/tzufim-apps-script.gs).
 * Leave empty to run the form in preview mode: submissions are not sent anywhere.
 */
export const SURVEY_ENDPOINT = '';

export interface Option {
  id: string;
  label: string;
  hint?: string;
}

interface Base {
  id: string;
  title: string;
  help?: string;
  required?: boolean;
}

export type Question =
  | (Base & { type: 'text'; placeholder?: string; inputType?: 'text' | 'tel' | 'email'; dir?: 'ltr' | 'rtl' })
  | (Base & { type: 'textarea'; placeholder?: string })
  | (Base & { type: 'single'; options: Option[]; other?: boolean; columns?: 1 | 2 | 3 })
  | (Base & { type: 'multi'; options: Option[]; other?: boolean; max?: number; columns?: 1 | 2 | 3 })
  | (Base & { type: 'scale'; min: number; max: number; minLabel: string; maxLabel: string })
  | (Base & { type: 'matrix'; rows: Option[]; levels: Option[] });

export interface Section {
  id: string;
  title: string;
  intro: string;
  questions: Question[];
}

export const TOOL_LEVELS: Option[] = [
  { id: 'none', label: 'לא מכיר/ה' },
  { id: 'heard', label: 'שמעתי' },
  { id: 'tried', label: 'ניסיתי' },
  { id: 'regular', label: 'משתמש/ת קבוע' },
];

export const sections: Section[] = [
  {
    id: 'about',
    title: 'קצת עליך ועל העסק',
    intro: 'כדי שנבין מי יושב סביב השולחן ונתאים את הדוגמאות לעולם שלך.',
    questions: [
      { id: 'name', type: 'text', title: 'שם', placeholder: 'שם פרטי ושם משפחה', required: true },
      { id: 'business', type: 'text', title: 'שם העסק ומה הוא עושה, במשפט', placeholder: 'לדוגמה: "סטודיו נועה – עיצוב גרפי למותגים קטנים"' },
      {
        id: 'field',
        type: 'single',
        title: 'באיזה תחום העסק?',
        required: true,
        columns: 2,
        other: true,
        options: [
          { id: 'professional', label: 'שירותים מקצועיים וייעוץ' },
          { id: 'finance', label: 'הנהלת חשבונות, ביטוח ופיננסים' },
          { id: 'health', label: 'טיפול, בריאות ורווחה' },
          { id: 'education', label: 'חינוך, הדרכה ואימון' },
          { id: 'creative', label: 'עיצוב, קריאייטיב ושיווק' },
          { id: 'retail', label: 'מסחר, מוצרים וחנות אונליין' },
          { id: 'trades', label: 'בנייה, שיפוצים ומקצועות טכניים' },
          { id: 'realestate', label: 'נדל״ן' },
          { id: 'tech', label: 'הייטק ותוכנה' },
          { id: 'events', label: 'אירועים, אוכל והסעדה' },
        ],
      },
      {
        id: 'size',
        type: 'single',
        title: 'כמה אנשים עובדים בעסק?',
        required: true,
        columns: 2,
        options: [
          { id: 'solo', label: 'רק אני' },
          { id: '2-5', label: '2–5' },
          { id: '6-15', label: '6–15' },
          { id: '16+', label: '16 ומעלה' },
        ],
      },
      {
        id: 'years',
        type: 'single',
        title: 'כמה זמן העסק קיים?',
        columns: 2,
        options: [
          { id: 'new', label: 'פחות משנה' },
          { id: '1-3', label: '1–3 שנים' },
          { id: '3-10', label: '3–10 שנים' },
          { id: '10+', label: 'יותר מ-10 שנים' },
        ],
      },
    ],
  },
  {
    id: 'pains',
    title: 'איפה הולך לך הזמן',
    intro: 'סוכן טוב מתחיל מכאב אמיתי. כאן נבין מה שוחק אותך ביום-יום.',
    questions: [
      {
        id: 'time_sinks',
        type: 'multi',
        title: 'על מה הולך לך הכי הרבה זמן שהיית שמח/ה להוריד מהראש?',
        help: 'אפשר לבחור עד 4',
        max: 4,
        required: true,
        columns: 2,
        other: true,
        options: [
          { id: 'whatsapp', label: 'מענה ללקוחות בוואטסאפ ובמייל' },
          { id: 'scheduling', label: 'תיאום פגישות ותזכורות' },
          { id: 'leads', label: 'מעקב אחרי לידים ופניות' },
          { id: 'quotes', label: 'הצעות מחיר, חשבוניות וגבייה' },
          { id: 'content', label: 'תוכן לרשתות ושיווק' },
          { id: 'docs', label: 'ניירת, טפסים ומסמכים' },
          { id: 'research', label: 'מחקר והכנת חומרים' },
          { id: 'reports', label: 'טבלאות, דוחות ומעקב מספרים' },
          { id: 'service', label: 'שירות ותמיכה אחרי מכירה' },
          { id: 'admin', label: 'ניהול משימות וסדר כללי' },
        ],
      },
      {
        id: 'hours',
        type: 'single',
        title: 'כמה שעות בשבוע הולכות על משימות שחוזרות על עצמן?',
        required: true,
        columns: 3,
        options: [
          { id: '<2', label: 'פחות מ-2' },
          { id: '2-5', label: '2–5' },
          { id: '5-10', label: '5–10' },
          { id: '10-20', label: '10–20' },
          { id: '20+', label: 'יותר מ-20' },
          { id: 'unknown', label: 'אין לי מושג' },
        ],
      },
      {
        id: 'dream_task',
        type: 'textarea',
        title: 'אם היה לך עוזר דיגיטלי שעובד 24/7, מה הדבר הראשון שהיית מעביר/ה אליו?',
        help: 'תאר/י משימה אחת ספציפית, כמה שיותר מוחשי. מזה נבנה דוגמאות בסדנה.',
        placeholder: 'לדוגמה: "כל פנייה בוואטסאפ תקבל תשובה ראשונית, תשאל את השאלות הנכונות ותקבע לי שיחה ביומן"',
        required: true,
      },
      {
        id: 'bottleneck',
        type: 'textarea',
        title: 'מה הדבר שהכי מעכב את הצמיחה של העסק כרגע?',
        placeholder: 'זמן, לקוחות חדשים, סדר, שיווק, משהו אחר…',
      },
    ],
  },
  {
    id: 'goals',
    title: 'מה תרצה/י לקחת מהסדנה',
    intro: 'כדי שהתוכן יתאים בדיוק למה שחשוב לך.',
    questions: [
      {
        id: 'goals',
        type: 'multi',
        title: 'מה הכי חשוב לך להשיג בסדנה?',
        help: 'אפשר לבחור עד 3',
        max: 3,
        required: true,
        columns: 2,
        other: true,
        options: [
          { id: 'understand', label: 'להבין מה זה בכלל ״סוכן AI״ ומה הוא יודע לעשות' },
          { id: 'build_own', label: 'לצאת עם סוכן עובד לעסק שלי' },
          { id: 'save_time', label: 'לחסוך זמן על משימות שחוזרות' },
          { id: 'sales', label: 'יותר לידים ומכירות' },
          { id: 'service', label: 'שירות לקוחות מהיר וטוב יותר' },
          { id: 'content', label: 'לייצר תוכן ושיווק מהר יותר' },
          { id: 'connect', label: 'לחבר בין הכלים שאני כבר משתמש/ת בהם' },
          { id: 'tools_map', label: 'להכיר את הכלים ולדעת מה מתאים לי' },
        ],
      },
      {
        id: 'depth',
        type: 'single',
        title: 'איזה סגנון סדנה מתאים לך?',
        required: true,
        columns: 1,
        options: [
          { id: 'inspire', label: 'השראה והיכרות', hint: 'להבין מה אפשר, לראות הדגמות, בלי ידיים על המקלדת' },
          { id: 'guided', label: 'מעשית ומודרכת', hint: 'בונים יחד צעד אחר צעד סוכן לדוגמה' },
          { id: 'deep', label: 'עבודה עצמית על העסק שלי', hint: 'כל אחד בונה סוכן אמיתי לעסק שלו, עם ליווי' },
        ],
      },
      {
        id: 'success',
        type: 'textarea',
        title: 'איך תדע/י שהסדנה הצליחה בשבילך?',
        placeholder: 'לדוגמה: "שאצא עם בוט שעונה ללקוחות על שאלות נפוצות ושאדע לתחזק אותו לבד"',
      },
    ],
  },
  {
    id: 'skills',
    title: 'ידע וכלים',
    intro: 'אין כאן תשובה נכונה. זה רק כדי שנדע מאיפה מתחילים ואיך לבנות קבוצה מאוזנת.',
    questions: [
      {
        id: 'ai_comfort',
        type: 'scale',
        title: 'עד כמה נוח לך היום לעבוד עם כלי AI?',
        min: 1,
        max: 5,
        minLabel: 'בכלל לא',
        maxLabel: 'מרגיש/ה בבית',
        required: true,
      },
      {
        id: 'tools',
        type: 'matrix',
        title: 'עד כמה יצא לך לעבוד עם הכלים האלה?',
        help: 'סמנו שורה לכל כלי. ״לא מכיר/ה״ זו תשובה מצוינת.',
        required: true,
        levels: TOOL_LEVELS,
        rows: [
          { id: 'chatgpt', label: 'ChatGPT', hint: 'צ׳אט רגיל' },
          { id: 'gpts', label: 'GPTs מותאמים', hint: 'בוטים אישיים בתוך ChatGPT' },
          { id: 'claude', label: 'Claude', hint: 'צ׳אט של Anthropic' },
          { id: 'claude_code', label: 'Claude Code / Cowork', hint: 'סוכן שעובד על קבצים ומחשב' },
          { id: 'gemini', label: 'Gemini וגוגל', hint: 'Gemini, Gems, AI בתוך Gmail ו-Docs' },
          { id: 'notebooklm', label: 'NotebookLM', hint: 'שאלות ותשובות על מסמכים שלך' },
          { id: 'copilot', label: 'Microsoft Copilot', hint: 'AI בתוך Word, Excel, Outlook' },
          { id: 'n8n', label: 'n8n', hint: 'בניית אוטומציות וסוכנים' },
          { id: 'make_zapier', label: 'Make / Zapier', hint: 'חיבור בין אפליקציות' },
          { id: 'vibe', label: 'Lovable / Bolt / Base44', hint: 'בניית אפליקציות בשפה חופשית' },
          { id: 'whatsapp_bot', label: 'בוט וואטסאפ', hint: 'מענה אוטומטי ללקוחות' },
        ],
      },
      {
        id: 'code',
        type: 'single',
        title: 'מה היחס שלך לקוד?',
        required: true,
        columns: 1,
        options: [
          { id: 'no_code', label: 'לא נוגע/ת בקוד, ועדיף שלא יהיה צורך' },
          { id: 'willing', label: 'לא כותב/ת קוד, אבל אשמח לנסות עם עזרה של AI' },
          { id: 'some', label: 'כתבתי קצת: סקריפטים, נוסחאות מורכבות, HTML' },
          { id: 'dev', label: 'מתכנת/ת או בעל/ת רקע טכני' },
        ],
      },
      {
        id: 'stack',
        type: 'multi',
        title: 'באילו כלים העסק משתמש היום?',
        help: 'כדי שנדע לאן הסוכנים יצטרכו להתחבר',
        columns: 2,
        other: true,
        options: [
          { id: 'google', label: 'גוגל: Gmail, יומן, Drive, Sheets' },
          { id: 'microsoft', label: 'מיקרוסופט: Outlook, Excel, Teams' },
          { id: 'wa_business', label: 'WhatsApp Business' },
          { id: 'crm', label: 'מערכת CRM: monday, Fireberry ועוד' },
          { id: 'invoicing', label: 'חשבוניות: Morning, iCount, ריווחית' },
          { id: 'site', label: 'אתר: Wix, WordPress, Shopify ועוד' },
          { id: 'canva', label: 'Canva' },
          { id: 'booking', label: 'מערכת זימון תורים' },
          { id: 'notion', label: 'ניהול משימות: Notion, Trello, Asana' },
          { id: 'paper', label: 'בעיקר מחברת, אקסל וזיכרון 🙂' },
        ],
      },
      {
        id: 'blockers',
        type: 'multi',
        title: 'מה עצר אותך עד היום מלהשתמש יותר ב-AI?',
        columns: 2,
        other: true,
        options: [
          { id: 'time', label: 'אין זמן ללמוד' },
          { id: 'where', label: 'לא יודע/ת מאיפה להתחיל' },
          { id: 'tech', label: 'נראה לי טכני מדי' },
          { id: 'trust', label: 'לא סומך/ת על התוצאות' },
          { id: 'privacy', label: 'חשש מפרטיות ומידע של לקוחות' },
          { id: 'cost', label: 'עלויות ומנויים' },
          { id: 'tried', label: 'ניסיתי ולא הצלחתי להפיק תועלת' },
          { id: 'nothing', label: 'שום דבר, אני כבר בפנים' },
        ],
      },
    ],
  },
  {
    id: 'format',
    title: 'פורמט ולוגיסטיקה',
    intro: 'מתי, איפה ואיך הכי נוח לך.',
    questions: [
      {
        id: 'format',
        type: 'single',
        title: 'איזה מבנה הכי מתאים לך?',
        required: true,
        columns: 1,
        options: [
          { id: 'one_long', label: 'מפגש אחד מרוכז', hint: '4–5 שעות, יוצאים עם משהו ביד' },
          { id: 'series', label: 'סדרה של 3–4 מפגשים', hint: 'שבועיים, כשעתיים וחצי כל אחד, עם תרגול בין לבין' },
          { id: 'intro_then', label: 'הרצאת מבוא ואז להחליט', hint: 'ערב פתוח של שעה וחצי, ומי שרוצה ממשיך' },
        ],
      },
      {
        id: 'location',
        type: 'single',
        title: 'איפה?',
        required: true,
        columns: 3,
        options: [
          { id: 'frontal', label: 'פרונטלי ביישוב' },
          { id: 'zoom', label: 'בזום' },
          { id: 'either', label: 'לא משנה לי' },
        ],
      },
      {
        id: 'when',
        type: 'multi',
        title: 'אילו זמנים מתאימים לך?',
        help: 'אפשר לבחור כמה',
        required: true,
        columns: 2,
        options: [
          { id: 'morning', label: 'בוקר באמצע השבוע' },
          { id: 'noon', label: 'צהריים באמצע השבוע' },
          { id: 'evening', label: 'ערב באמצע השבוע' },
          { id: 'friday', label: 'שישי בבוקר' },
        ],
      },
      {
        id: 'laptop',
        type: 'single',
        title: 'יש לך מחשב נייד שתוכל/י להביא?',
        columns: 3,
        options: [
          { id: 'yes', label: 'כן' },
          { id: 'no', label: 'לא' },
          { id: 'tablet', label: 'רק טאבלט' },
        ],
      },
    ],
  },
  {
    id: 'price',
    title: 'השקעה',
    intro: 'תשובה כנה כאן עוזרת לבנות סדנה שמתאימה לכולם. אין התחייבות.',
    questions: [
      {
        id: 'price_workshop',
        type: 'single',
        title: 'כמה היית מוכן/ה להשקיע בסדנה מלאה, שבסופה יש לך סוכן עובד לעסק?',
        help: 'מחיר למשתתף, לכל הסדנה',
        required: true,
        columns: 3,
        options: [
          { id: '0-250', label: 'עד 250 ₪' },
          { id: '250-500', label: '250–500 ₪' },
          { id: '500-800', label: '500–800 ₪' },
          { id: '800-1200', label: '800–1,200 ₪' },
          { id: '1200-2000', label: '1,200–2,000 ₪' },
          { id: '2000+', label: 'מעל 2,000 ₪' },
        ],
      },
      {
        id: 'followup',
        type: 'multi',
        title: 'מה מעניין אותך מעבר לסדנה?',
        columns: 1,
        options: [
          { id: 'personal', label: 'ליווי אישי לבניית סוכן לעסק שלי', hint: 'פגישה או שתיים 1:1' },
          { id: 'done_for_you', label: 'שמישהו יבנה לי את הסוכן מקצה לקצה' },
          { id: 'community', label: 'קבוצת המשך קהילתית', hint: 'מפגש חודשי, שאלות, טיפים' },
          { id: 'none', label: 'רק הסדנה, תודה' },
        ],
      },
      {
        id: 'decision',
        type: 'multi',
        title: 'מה הכי ישפיע על ההחלטה שלך להירשם?',
        help: 'אפשר לבחור עד 2',
        max: 2,
        columns: 2,
        options: [
          { id: 'price', label: 'המחיר' },
          { id: 'timing', label: 'מועד שמתאים לי' },
          { id: 'relevance', label: 'דוגמאות מהתחום שלי' },
          { id: 'outcome', label: 'לצאת עם תוצר מוחשי' },
          { id: 'group', label: 'קבוצה קטנה ואישית' },
          { id: 'people', label: 'מי עוד מגיע מהקהילה' },
        ],
      },
      {
        id: 'likelihood',
        type: 'scale',
        title: 'אם הסדנה תיפתח במתכונת שמתאימה לך, מה הסיכוי שתירשם/י?',
        min: 1,
        max: 5,
        minLabel: 'נמוך',
        maxLabel: 'כמעט בטוח',
        required: true,
      },
    ],
  },
  {
    id: 'contact',
    title: 'כמעט סיימנו',
    intro: 'איך לעדכן אותך כשהסדנה נפתחת.',
    questions: [
      { id: 'phone', type: 'text', inputType: 'tel', dir: 'ltr', title: 'טלפון (לוואטסאפ)', placeholder: '050-0000000' },
      { id: 'email', type: 'text', inputType: 'email', dir: 'ltr', title: 'אימייל', placeholder: 'name@example.com' },
      {
        id: 'notes',
        type: 'textarea',
        title: 'משהו נוסף שחשוב שאדע?',
        placeholder: 'נושא שחייב להיכנס, שאלה, בקשה מיוחדת…',
      },
    ],
  },
];

export const allQuestions: Question[] = sections.flatMap((s) => s.questions);

export interface SurveyResponse {
  id: string;
  submittedAt: string;
  answers: Record<string, unknown>;
}
