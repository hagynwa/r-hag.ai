import type { Lang } from '../i18n';

/** Copy for the Hag.AI WhatsApp Agents product page and its home-page teaser. */
interface Step {
  title: string;
  text: string;
}
interface PriceLine {
  title: string;
  text: string;
}
interface BotsCopy {
  meta: { title: string; description: string };
  status: string;
  eyebrow: string;
  title: string;
  lead: string;
  ctaDemo: string;
  ctaDocs: string;
  ctaJoin: string;
  ctaWhatsapp: string;
  ctaEmail: string;
  whatsappText: string;
  emailSubject: string;
  how: { label: string; title: string; steps: Step[]; note: string };
  demo: { label: string; title: string; text: string; fallback: string; transcript: string };
  screens: { label: string; title: string; text: string };
  what: { label: string; title: string; items: Step[] };
  connect: { label: string; title: string; lead: string; points: string[] };
  customer: { label: string; title: string; text: string };
  pricing: { label: string; title: string; text: string; lines: PriceLine[]; caps: string; note: string; cta: string };
  stage: { label: string; title: string; text: string };
  trust: {
    label: string;
    title: string;
    operator: string;
    operatorText: string;
    links: { docs: string; security: string; privacy: string; terms: string; meta: string };
  };
  join: { title: string; text: string };
  teaser: { badge: string; title: string; text: string; cta: string };
}

export const bots: Record<Lang, BotsCopy> = {
  he: {
    meta: {
      title: 'Hag.AI WhatsApp Agents · פלטפורמת סוכני AI בוואטסאפ לעסקים קטנים',
      description:
        'פלטפורמת SaaS רב-לקוחות שבה כל עסק קטן מפעיל סוכן AI שעונה ללקוחות שלו בוואטסאפ. כל עסק מחבר חשבון WhatsApp Business משלו דרך YCloud Embedded Signup ומשלם פעם בחודש לפי השימוש בפועל.',
    },
    status: 'פיילוט עם עסקים ראשונים בישראל',
    eyebrow: 'Hag.AI WhatsApp Agents',
    title: 'פלטפורמת סוכני AI בוואטסאפ לעסקים קטנים.',
    lead:
      'כל עסק פותח חשבון בפלטפורמה, מגדיר סוכן AI עם המידע של העסק, ומחבר את מספר הוואטסאפ שלו דרך YCloud. הסוכן עונה ללקוחות 24/7, והעסק רואה כל שיחה, מתערב כשצריך ומשלם פעם בחודש לפי השימוש.',
    ctaDemo: 'לצפייה בדמו',
    ctaDocs: 'לתיעוד הטכני',
    ctaJoin: 'להצטרפות לפיילוט',
    ctaWhatsapp: 'לשיחה בוואטסאפ',
    ctaEmail: 'לשליחת מייל',
    whatsappText: 'היי, הגעתי מהאתר ואשמח לשמוע על הפיילוט של Hag.AI WhatsApp Agents לעסק שלי',
    emailSubject: 'Hag.AI WhatsApp Agents: הצטרפות לפיילוט',
    how: {
      label: 'איך זה עובד',
      title: 'שלושה שלבים, בלי ידע טכני.',
      steps: [
        {
          title: 'פותחים חשבון לעסק',
          text: 'שם העסק, מייל ואמצעי תשלום. כל עסק מקבל סביבת עבודה נפרדת ומבודדת בפלטפורמה. לא מחייבים בשלב הזה.',
        },
        {
          title: 'מגדירים את הסוכן',
          text: 'הנחיות וסגנון, ובסיס ידע: שעות פעילות, מחירים, מדיניות ושאלות נפוצות. אפשר לבדוק את הסוכן לפני שהוא עולה לאוויר.',
        },
        {
          title: 'מחברים את הוואטסאפ דרך YCloud',
          text: 'העסק מתחבר בתהליך ההרשמה המודרך של Meta (Embedded Signup) דרך YCloud, ומאמת את המספר בקוד. מרגע זה הסוכן עונה ללקוחות.',
        },
      ],
      note: 'בזמן הפיילוט ההרשמה נפתחת דרך קישור הצטרפות, וצוות Hag.AI מגדיר את הסוכן יחד עם העסק.',
    },
    demo: {
      label: 'דמו',
      title: 'הזרימה המלאה, בכמה דקות.',
      text: 'הרשמה של עסק, חיבור וואטסאפ ב-Embedded Signup, לקוח ששולח הודעה, הסוכן שעונה, והשיחה והשימוש במסך של העסק. הסרטון באנגלית, בסביבת הדגמה עם נתונים לדוגמה.',
      fallback: 'הדפדפן לא מנגן את הסרטון. אפשר להוריד אותו:',
      transcript: 'כתוביות (VTT)',
    },
    screens: {
      label: 'המוצר',
      title: 'אותו מוצר לכל עסק. כל עסק בסביבה משלו.',
      text: 'מסכים מהאפליקציה, עם נתונים לדוגמה.',
    },
    what: {
      label: 'מה העסק מקבל',
      title: 'סוכן AI שעובד בתוך הוואטסאפ של העסק.',
      items: [
        {
          title: 'עונה ללקוחות',
          text: 'הסוכן מקבל את ההודעות שמגיעות למספר של העסק ועונה בעברית או באנגלית, על סמך המידע שהעסק הגדיר.',
        },
        {
          title: 'שאלות נפוצות והזמנות',
          text: 'שעות פעילות, מחירים, מיקום ומדיניות, ואיסוף פרטים להזמנה או לתור.',
        },
        {
          title: 'העסק בשליטה',
          text: 'כל שיחה מופיעה בתיבת השיחות של העסק. אפשר להשתלט על שיחה ולענות בעצמכם, ולעדכן את בסיס הידע בכל רגע.',
        },
        {
          title: 'מבודד בין עסקים',
          text: 'השיחות, ההגדרות והעלויות של עסק אחד לא נגישות לאף עסק אחר. הבידוד נאכף ברמת בסיס הנתונים.',
        },
      ],
    },
    connect: {
      label: 'חיבור וואטסאפ',
      title: 'לכל עסק חשבון WhatsApp Business משלו.',
      lead:
        'החיבור נעשה דרך YCloud, ספקית של WhatsApp Business Platform, בתהליך ההרשמה המודרך של Meta (Embedded Signup). כל עסק מחבר חשבון WhatsApp Business נפרד על המספר שלו.',
      points: [
        'החשבון והמספר שייכים לעסק, ונשארים שלו גם אם יעזוב את הפלטפורמה.',
        'מגבלות ההודעות ודירוג האיכות של כל מספר לא משותפים עם עסקים אחרים.',
        'הודעות נכנסות מגיעות לפלטפורמה ב-webhook חתום, ומשויכות לעסק לפי המספר שאליו נשלחו.',
      ],
    },
    customer: {
      label: 'מול הלקוח שלכם',
      title: 'שיחת וואטסאפ רגילה.',
      text: 'הלקוחות כותבים למספר של העסק, כמו תמיד. בלי אפליקציה חדשה, בלי הרשמה ובלי קישורים.',
    },
    pricing: {
      label: 'תמחור',
      title: 'דמי בסיס חודשיים ותשלום לפי שימוש.',
      text: 'בלי חבילות ובלי טעינת קרדיט מראש. אמצעי התשלום נשמר פעם אחת, ופעם בחודש העסק מחויב על החודש הקודם, בשלוש שורות נפרדות בחשבונית:',
      lines: [
        { title: 'דמי בסיס', text: 'סכום חודשי קבוע לכל עסק.' },
        {
          title: 'הודעות WhatsApp',
          text: 'לפי התעריפים של Meta לכל הודעה (דרך YCloud), בתוספת עמלת פלטפורמה. Meta נותנת 1,000 הודעות שירות בחינם לכל מספר בחודש.',
        },
        { title: 'שימוש ב-AI', text: 'לפי השימוש בפועל של הסוכן, בתוספת עמלת פלטפורמה.' },
      ],
      caps: 'לכל עסק תקרת הוצאה חודשית ומגבלה יומית שמגינה מפני ספאם ולולאות בין בוטים, והעסק רואה את השימוש המצטבר בכל רגע. חיוב באמצע החודש יתבצע רק אם סוכם מראש על סף חיוב ביניים והשימוש עבר אותו, והסכום מקוזז מהחשבון החודשי.',
      note: 'תעריפי הפיילוט נשלחים לפי בקשה.',
      cta: 'לבקשת תעריפי הפיילוט',
    },
    stage: {
      label: 'מצב המוצר',
      title: 'פיילוט עם עסקים ראשונים בישראל.',
      text: 'הפלטפורמה פועלת בפיילוט עם עסקים ראשונים. עסקים חדשים מצטרפים לפיילוט דרך קישור הצטרפות, ופותחים את החשבון ומחברים את הוואטסאפ בעצמם.',
    },
    trust: {
      label: 'מי עומד מאחורי המוצר',
      title: 'Hag.AI',
      operator: 'מופעל על ידי Hag.AI · חגי רטיג, כפר סבא, ישראל',
      operatorText: 'פרטים טכניים, אבטחה ומדיניות (באנגלית):',
      links: {
        docs: 'תיעוד טכני',
        security: 'אבטחה ועיבוד נתונים',
        privacy: 'מדיניות פרטיות',
        terms: 'תנאי שימוש',
        meta: 'תנאי WhatsApp Business של Meta',
      },
    },
    join: {
      title: 'רוצים להצטרף לפיילוט?',
      text: 'ספרו לנו על העסק ומה הייתם רוצים שהסוכן יעשה, ונשלח קישור הצטרפות.',
    },
    teaser: {
      badge: 'פיילוט',
      title: 'Hag.AI WhatsApp Agents: סוכני AI בוואטסאפ לעסקים קטנים',
      text: 'פלטפורמה שבה כל עסק מחבר את הוואטסאפ שלו דרך YCloud ומפעיל סוכן AI שעונה ללקוחות.',
      cta: 'למוצר',
    },
  },
  en: {
    meta: {
      title: 'Hag.AI WhatsApp Agents · AI agent platform for small businesses on WhatsApp',
      description:
        'A multi-tenant SaaS platform where each small business runs an AI agent that answers its customers on WhatsApp. Every business connects its own WhatsApp Business Account through YCloud Embedded Signup and pays monthly for actual usage.',
    },
    status: 'Pilot with first businesses in Israel',
    eyebrow: 'Hag.AI WhatsApp Agents',
    title: 'The AI agent platform for small businesses on WhatsApp.',
    lead:
      'Each business creates an account, sets up an AI agent with its own information, and connects its WhatsApp number through YCloud. The agent answers customers around the clock; the business sees every conversation, steps in when needed, and pays monthly for what it uses.',
    ctaDemo: 'Watch the demo',
    ctaDocs: 'Read the docs',
    ctaJoin: 'Join the pilot',
    ctaWhatsapp: 'Chat on WhatsApp',
    ctaEmail: 'Send an email',
    whatsappText: 'Hi, I found your site and would like to hear about the Hag.AI WhatsApp Agents pilot for my business',
    emailSubject: 'Hag.AI WhatsApp Agents: joining the pilot',
    how: {
      label: 'How it works',
      title: 'Three steps, no technical knowledge.',
      steps: [
        {
          title: 'Create a business account',
          text: 'Business name, email and a payment method. Every business gets its own isolated workspace on the platform. Nothing is charged at this stage.',
        },
        {
          title: 'Set up the agent',
          text: 'Instructions and tone, plus a knowledge base: opening hours, prices, policies and common questions. Test the agent before it goes live.',
        },
        {
          title: 'Connect WhatsApp through YCloud',
          text: 'The business signs in through Meta’s guided Embedded Signup flow, powered by YCloud, and verifies its number with a code. From then on the agent answers customers.',
        },
      ],
      note: 'During the pilot, sign-up opens through an invitation link, and the Hag.AI team configures the agent together with the business.',
    },
    demo: {
      label: 'Demo',
      title: 'The full flow, in a few minutes.',
      text: 'A business signs up, connects WhatsApp through Embedded Signup, a customer sends a message, the agent replies, and the business sees the conversation and its usage. Recorded in a demo environment with sample data.',
      fallback: 'Your browser can’t play this video. Download it:',
      transcript: 'Captions (VTT)',
    },
    screens: {
      label: 'The product',
      title: 'The same product for every business. Each business in its own workspace.',
      text: 'Screens from the app, with sample data.',
    },
    what: {
      label: 'What a business gets',
      title: 'An AI agent that works inside the business’s WhatsApp.',
      items: [
        {
          title: 'Replies to customers',
          text: 'The agent receives messages sent to the business’s number and replies in Hebrew or English, based on the information the business configured.',
        },
        {
          title: 'Common questions and orders',
          text: 'Opening hours, prices, location and policies, and collecting details for an order or appointment.',
        },
        {
          title: 'The business stays in control',
          text: 'Every conversation shows up in the business’s inbox. Take over a conversation and reply yourself, and update the knowledge base at any time.',
        },
        {
          title: 'Isolated between businesses',
          text: 'One business’s conversations, settings and costs are never accessible to any other business. Isolation is enforced in the database.',
        },
      ],
    },
    connect: {
      label: 'WhatsApp connection',
      title: 'Every business has its own WhatsApp Business Account.',
      lead:
        'Businesses connect through YCloud, a WhatsApp Business Platform provider, using Meta’s guided sign-up flow (Embedded Signup). Each business connects a separate WhatsApp Business Account on its own number.',
      points: [
        'The account and the number belong to the business, and stay with it if it leaves the platform.',
        'Each number’s messaging limits and quality rating are never shared with other businesses.',
        'Inbound messages reach the platform through a signed webhook and are routed to the business by the number they were sent to.',
      ],
    },
    customer: {
      label: 'For your customers',
      title: 'An ordinary WhatsApp chat.',
      text: 'Customers message the business’s number as they always have. No new app, no sign-up and no links.',
    },
    pricing: {
      label: 'Pricing',
      title: 'A monthly base fee plus usage.',
      text: 'No packages and no prepaid credit. The payment method is saved once, and each month the business is charged for the previous month, as three separate lines on the invoice:',
      lines: [
        { title: 'Base fee', text: 'A fixed monthly amount per business.' },
        {
          title: 'WhatsApp messages',
          text: 'Based on Meta’s per-message rates (via YCloud), plus a platform margin. Meta includes 1,000 free service messages per number per month.',
        },
        { title: 'AI usage', text: 'Metered by the agent’s actual usage, plus a platform margin.' },
      ],
      caps: 'Each business has a monthly spending cap and a daily limit that protects against spam and bot loops, and can see its running usage at any time. A mid-month charge happens only if an interim threshold was agreed in advance and usage passes it; that amount is deducted from the monthly bill.',
      note: 'Pilot rates are shared on request.',
      cta: 'Request pilot rates',
    },
    stage: {
      label: 'Product status',
      title: 'Pilot with first businesses in Israel.',
      text: 'The platform is running a pilot with its first businesses. New businesses join the pilot through an invitation link, then create their account and connect WhatsApp themselves.',
    },
    trust: {
      label: 'Who runs it',
      title: 'Hag.AI',
      operator: 'Operated by Hag.AI · Hagai Rettig, Kfar Saba, Israel',
      operatorText: 'Technical details, security and policies:',
      links: {
        docs: 'Documentation',
        security: 'Security & data processing',
        privacy: 'Privacy policy',
        terms: 'Terms of service',
        meta: 'Meta’s WhatsApp Business terms',
      },
    },
    join: {
      title: 'Want to join the pilot?',
      text: 'Tell us about your business and what you’d like the agent to do, and we’ll send you an invitation link.',
    },
    teaser: {
      badge: 'Pilot',
      title: 'Hag.AI WhatsApp Agents: AI agents on WhatsApp for small businesses',
      text: 'A platform where each business connects its own WhatsApp through YCloud and runs an AI agent that answers its customers.',
      cta: 'See the product',
    },
  },
};
