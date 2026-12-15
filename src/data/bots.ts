import type { Lang } from '../i18n';

/** Copy for the WhatsApp bots product page and its home-page teaser. */
interface BotsCopy {
  meta: { title: string; description: string };
  status: string;
  eyebrow: string;
  title: string;
  lead: string;
  ctaWhatsapp: string;
  ctaEmail: string;
  whatsappText: string;
  emailSubject: string;
  what: { label: string; title: string; items: { title: string; text: string }[] };
  connect: { label: string; title: string; lead: string; steps: { title: string; text: string }[] };
  customer: { label: string; title: string; text: string };
  pricing: { label: string; title: string; text: string; note: string };
  stage: { label: string; title: string; text: string };
  join: { title: string; text: string };
  teaser: { badge: string; title: string; text: string; cta: string };
}

export const bots: Record<Lang, BotsCopy> = {
  he: {
    meta: {
      title: 'בוטי וואטסאפ לעסקים קטנים · Hag.Ai',
      description:
        'סוכן AI שעונה ללקוחות של העסק בוואטסאפ, מותאם לכל עסק. לכל עסק חשבון WhatsApp Business נפרד, ותשלום חודשי לפי השימוש בפועל. בפיתוח, עם הצטרפות מוקדמת.',
    },
    status: 'בפיתוח · הצטרפות מוקדמת',
    eyebrow: 'Hag.Ai · לעסקים קטנים בישראל',
    title: 'בוט וואטסאפ שעונה ללקוחות שלכם.',
    lead:
      'פלטפורמה שמפעילה סוכני AI בוואטסאפ בשביל עסקים קטנים. אני בונה לכל עסק סוכן משלו, שעונה ללקוחות ומשיב על השאלות שחוזרות כל יום. העסק לא צריך ידע טכני.',
    ctaWhatsapp: 'לשיחה בוואטסאפ',
    ctaEmail: 'לשליחת מייל',
    whatsappText: 'היי, הגעתי מהאתר ואשמח לשמוע על בוט וואטסאפ לעסק שלי',
    emailSubject: 'בוט וואטסאפ לעסק: הצטרפות מוקדמת',
    what: {
      label: 'מה המוצר',
      title: 'סוכן AI שעובד בתוך הוואטסאפ של העסק.',
      items: [
        {
          title: 'עונה ללקוחות',
          text: 'הסוכן מקבל את ההודעות שמגיעות למספר של העסק ועונה בעברית, על סמך המידע שהעסק מסר.',
        },
        {
          title: 'שאלות נפוצות',
          text: 'שעות פעילות, מחירים, מיקום, מדיניות ושאר השאלות שחוזרות כל יום.',
        },
        {
          title: 'מותאם לעסק',
          text: 'כל סוכן נבנה לעסק אחד: ההנחיות, המידע והכלים שהוא צריך. אני בונה ומעדכן אותו, לא העסק.',
        },
        {
          title: 'מבודד בין עסקים',
          text: 'השיחות, ההגדרות והעלויות של עסק אחד לא נגישות לאף עסק אחר.',
        },
      ],
    },
    connect: {
      label: 'איך עסק מתחבר',
      title: 'לכל עסק חשבון WhatsApp Business משלו.',
      lead:
        'החיבור נעשה דרך YCloud, ספקית רשמית של WhatsApp Business Platform, בתהליך הרשמה מודרך של Meta (Embedded Signup). לכל עסק נפתח חשבון WhatsApp Business נפרד, על המספר של העסק או על מספר חדש שאני מספק, כך שמגבלות ההודעות ודירוג האיכות לא משותפים עם עסקים אחרים.',
      steps: [
        { title: 'הזמנה אישית', text: 'אחרי שיחת היכרות, העסק מקבל קישור הצטרפות אישי. ממלאים את שם העסק ומייל, ושומרים כרטיס אשראי. לא מחייבים בשלב הזה.' },
        {
          title: 'חיבור WhatsApp',
          text: 'העסק מתחבר עם חשבון פייסבוק בתהליך ההרשמה המודרך ומאמת את המספר בקוד. אין צורך בידע טכני.',
        },
        { title: 'הפעלת הסוכן', text: 'אני מחבר למספר את הסוכן שבניתי לעסק, והוא מתחיל לענות ללקוחות.' },
      ],
    },
    customer: {
      label: 'מול הלקוח שלכם',
      title: 'שיחת וואטסאפ רגילה.',
      text: 'הלקוחות כותבים למספר של העסק, כמו תמיד. בלי אפליקציה חדשה, בלי הרשמה ובלי קישורים.',
    },
    pricing: {
      label: 'מודל עסקי',
      title: 'דמי בסיס ותשלום לפי שימוש.',
      text: 'בלי חבילות ובלי טעינת קרדיט מראש. פעם בחודש העסק מחויב על החודש הקודם: דמי בסיס קבועים, הודעות WhatsApp ושימוש בבינה מלאכותית, בשלוש שורות נפרדות בחשבונית.',
      note: 'המחירים נקבעים לכל עסק בנפרד. דברו איתי.',
    },
    stage: {
      label: 'איפה זה עומד',
      title: 'הפלטפורמה בפיתוח.',
      text: 'אני בונה אותה באבני דרך, ובסופן פיילוט עם מספר קטן של עסקים. אפשר להירשם עכשיו להצטרפות מוקדמת.',
    },
    join: {
      title: 'רוצים להצטרף מוקדם?',
      text: 'ספרו לי על העסק ומה הייתם רוצים שהבוט יעשה.',
    },
    teaser: {
      badge: 'בפיתוח',
      title: 'בוטי וואטסאפ לעסקים קטנים',
      text: 'סוכן AI שעונה ללקוחות של העסק בוואטסאפ, עם חשבון WhatsApp Business נפרד לכל עסק.',
      cta: 'לפרטים ולהצטרפות מוקדמת',
    },
  },
  en: {
    meta: {
      title: 'WhatsApp bots for small businesses · Hag.Ai',
      description:
        'An AI agent that answers a business’s customers on WhatsApp, built for each business. Every business gets a separate WhatsApp Business account and pays monthly for actual usage. In development, with early access.',
    },
    status: 'In development · early access',
    eyebrow: 'Hag.Ai · for small businesses in Israel',
    title: 'A WhatsApp bot that answers your customers.',
    lead:
      'A platform that runs AI agents on WhatsApp for small businesses. I build each business its own agent, which replies to customers and answers the questions that come up every day. The business needs no technical knowledge.',
    ctaWhatsapp: 'Chat on WhatsApp',
    ctaEmail: 'Send an email',
    whatsappText: 'Hi, I found your site and would like to hear about a WhatsApp bot for my business',
    emailSubject: 'WhatsApp bot for my business: early access',
    what: {
      label: 'The product',
      title: 'An AI agent that works inside the business’s WhatsApp.',
      items: [
        {
          title: 'Replies to customers',
          text: 'The agent receives messages sent to the business’s number and replies in Hebrew, based on information the business provided.',
        },
        { title: 'Common questions', text: 'Opening hours, prices, location, policies and the other questions that come up every day.' },
        {
          title: 'Built for the business',
          text: 'Each agent is built for one business: the instructions, information and tools it needs. I build and update it, not the business.',
        },
        {
          title: 'Isolated between businesses',
          text: 'One business’s conversations, settings and costs are never accessible to any other business.',
        },
      ],
    },
    connect: {
      label: 'How a business connects',
      title: 'Every business has its own WhatsApp Business account.',
      lead:
        'Businesses connect through YCloud, an official WhatsApp Business Platform provider, using Meta’s guided sign-up flow (Embedded Signup). Each business gets a separate WhatsApp Business account, on its own number or on a new number I provide, so messaging limits and quality rating are never shared with other businesses.',
      steps: [
        { title: 'Personal invitation', text: 'After an intro call, the business gets a personal sign-up link. It enters its name and email and saves a credit card. Nothing is charged at this stage.' },
        {
          title: 'Connect WhatsApp',
          text: 'The business signs in with Facebook in the guided flow and verifies its number with a code. No technical knowledge needed.',
        },
        { title: 'Agent goes live', text: 'I connect the agent I built for the business to its number, and it starts replying to customers.' },
      ],
    },
    customer: {
      label: 'For your customers',
      title: 'An ordinary WhatsApp chat.',
      text: 'Customers message the business’s number as they always have. No new app, no sign-up and no links.',
    },
    pricing: {
      label: 'Business model',
      title: 'Base fee plus usage.',
      text: 'No packages and no prepaid credit. Once a month the business is charged for the previous month: a fixed base fee, WhatsApp messages and AI usage, as three separate lines on the invoice.',
      note: 'Rates are set per business. Get in touch.',
    },
    stage: {
      label: 'Where it stands',
      title: 'The platform is in development.',
      text: 'I’m building it in milestones that end with a pilot with a small number of businesses. You can sign up for early access now.',
    },
    join: {
      title: 'Want early access?',
      text: 'Tell me about your business and what you’d like the bot to do.',
    },
    teaser: {
      badge: 'In development',
      title: 'WhatsApp bots for small businesses',
      text: 'An AI agent that answers a business’s customers on WhatsApp, with a separate WhatsApp Business account for each business.',
      cta: 'Details and early access',
    },
  },
};
