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
        'סוכן AI שעונה ללקוחות של העסק בוואטסאפ: שאלות נפוצות, תיאום תורים ומעבר לאדם כשצריך. כל עסק מתחבר עם חשבון WhatsApp Business משלו. בשלב פיילוט.',
    },
    status: 'פיילוט · הצטרפות מוקדמת',
    eyebrow: 'Hag.Ai · לעסקים קטנים בישראל',
    title: 'בוט וואטסאפ שעונה ללקוחות שלכם.',
    lead:
      'פלטפורמה שמפעילה סוכני AI בוואטסאפ בשביל עסקים קטנים. הסוכן עונה ללקוחות, משיב על שאלות נפוצות, עוזר לקבוע תורים ומעביר את השיחה לאדם מהעסק כשצריך.',
    ctaWhatsapp: 'לשיחה בוואטסאפ',
    ctaEmail: 'לשליחת מייל',
    whatsappText: 'היי, הגעתי מהאתר ואשמח לשמוע על בוט וואטסאפ לעסק שלי',
    emailSubject: 'בוט וואטסאפ לעסק: הצטרפות לפיילוט',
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
          title: 'תיאום תורים',
          text: 'בעסקים שעובדים עם תורים, הסוכן אוסף את הפרטים מהלקוח ועוזר לקבוע תור.',
        },
        {
          title: 'מעבר לאדם',
          text: 'כשהשאלה מחוץ לתחום של הסוכן, או כשהלקוח מבקש, השיחה עוברת לאדם מהעסק.',
        },
      ],
    },
    connect: {
      label: 'איך עסק מתחבר',
      title: 'לכל עסק חשבון WhatsApp Business משלו.',
      lead:
        'החיבור נעשה דרך YCloud, ספקית רשמית של WhatsApp Business Platform, בתהליך הרשמה מודרך של Meta (Embedded Signup). החשבון נפתח על שם העסק, נפרד מעסקים אחרים, והמספר נשאר בבעלות העסק.',
      steps: [
        { title: 'שיחת היכרות', text: 'מבינים יחד מה העסק צריך שהסוכן יעשה, ומה הוא לא אמור לעשות.' },
        {
          title: 'חיבור WhatsApp',
          text: 'העסק מתחבר עם חשבון פייסבוק בתהליך ההרשמה המודרך ומאמת את המספר בקוד. אין צורך בידע טכני.',
        },
        { title: 'הגדרת הסוכן', text: 'אני בונה ומגדיר את הסוכן לפי המידע של העסק, ובודק אותו איתכם לפני שהוא עולה.' },
        { title: 'הפעלה', text: 'הסוכן מתחיל לענות ללקוחות. אפשר לבקש שינויים בכל שלב.' },
      ],
    },
    customer: {
      label: 'מול הלקוח שלכם',
      title: 'שיחת וואטסאפ רגילה.',
      text: 'הלקוחות כותבים למספר של העסק, כמו תמיד. בלי אפליקציה חדשה, בלי הרשמה ובלי קישורים.',
    },
    pricing: {
      label: 'מודל עסקי',
      title: 'מנוי חודשי ותשלום לפי שימוש.',
      text: 'העסק משלם מנוי חודשי קבוע, ובנוסף לפי השימוש בפועל בהודעות. החיוב פעם בחודש.',
      note: 'תמחור פיילוט בהתאמה אישית, דברו איתי.',
    },
    stage: {
      label: 'איפה זה עומד',
      title: 'הפלטפורמה בשלב פיילוט.',
      text: 'עסקים מצטרפים בהזמנה, אחד אחד, כדי שאוכל ללוות כל חיבור. אפשר להירשם עכשיו להצטרפות מוקדמת.',
    },
    join: {
      title: 'רוצים להצטרף לפיילוט?',
      text: 'ספרו לי על העסק ומה הייתם רוצים שהבוט יעשה. אני חוזר לכל פנייה.',
    },
    teaser: {
      badge: 'פיילוט',
      title: 'בוטי וואטסאפ לעסקים קטנים',
      text: 'סוכן AI שעונה ללקוחות של העסק בוואטסאפ, עם חשבון WhatsApp Business משלכם.',
      cta: 'לפרטים ולהצטרפות מוקדמת',
    },
  },
  en: {
    meta: {
      title: 'WhatsApp bots for small businesses · Hag.Ai',
      description:
        'An AI agent that answers a business’s customers on WhatsApp: common questions, appointment booking and hand-off to a person when needed. Each business connects its own WhatsApp Business account. Now in pilot.',
    },
    status: 'Pilot · early access',
    eyebrow: 'Hag.Ai · for small businesses in Israel',
    title: 'A WhatsApp bot that answers your customers.',
    lead:
      'A platform that runs AI agents on WhatsApp for small businesses. The agent replies to customers, answers common questions, helps book appointments and hands the conversation to a person at the business when needed.',
    ctaWhatsapp: 'Chat on WhatsApp',
    ctaEmail: 'Send an email',
    whatsappText: 'Hi, I found your site and would like to hear about a WhatsApp bot for my business',
    emailSubject: 'WhatsApp bot for my business: joining the pilot',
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
          title: 'Appointment booking',
          text: 'For businesses that work by appointment, the agent collects the customer’s details and helps book a slot.',
        },
        {
          title: 'Hand-off to a person',
          text: 'When a question is outside the agent’s scope, or the customer asks, the conversation moves to a person at the business.',
        },
      ],
    },
    connect: {
      label: 'How a business connects',
      title: 'Every business has its own WhatsApp Business account.',
      lead:
        'Businesses connect through YCloud, an official WhatsApp Business Platform provider, using Meta’s guided sign-up flow (Embedded Signup). The account is created in the business’s own name, separate from other businesses, and the number stays the business’s own.',
      steps: [
        { title: 'Intro call', text: 'We work out together what the business needs the agent to do, and what it should not do.' },
        {
          title: 'Connect WhatsApp',
          text: 'The business signs in with Facebook in the guided flow and verifies its number with a code. No technical knowledge needed.',
        },
        { title: 'Set up the agent', text: 'I build and configure the agent from the business’s own information, and test it with you before it goes live.' },
        { title: 'Go live', text: 'The agent starts replying to customers. Changes can be requested at any point.' },
      ],
    },
    customer: {
      label: 'For your customers',
      title: 'An ordinary WhatsApp chat.',
      text: 'Customers message the business’s number as they always have. No new app, no sign-up and no links.',
    },
    pricing: {
      label: 'Business model',
      title: 'Monthly subscription plus usage.',
      text: 'The business pays a fixed monthly subscription plus actual message usage, billed once a month.',
      note: 'Pilot pricing is set per business. Get in touch.',
    },
    stage: {
      label: 'Where it stands',
      title: 'The platform is in pilot.',
      text: 'Businesses join by invitation, one at a time, so I can support each connection. You can sign up for early access now.',
    },
    join: {
      title: 'Want to join the pilot?',
      text: 'Tell me about your business and what you’d like the bot to do. I reply to every message.',
    },
    teaser: {
      badge: 'Pilot',
      title: 'WhatsApp bots for small businesses',
      text: 'An AI agent that answers a business’s customers on WhatsApp, on its own WhatsApp Business account.',
      cta: 'Details and early access',
    },
  },
};
