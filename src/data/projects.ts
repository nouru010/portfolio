// Every project on the site lives here. To add one, add an object to `projects`.
// The types below make `astro check` (and so the build) fail if a field is missing,
// a tag is misspelled, or a language is left out.
import type { Lang } from '../i18n/ui';

/** Tags a project can have. Add a new tag here first, with its label in both languages. */
export const tags = {
  html: { ar: 'HTML', en: 'HTML' },
  css: { ar: 'CSS', en: 'CSS' },
  astro: { ar: 'Astro', en: 'Astro' },
  react: { ar: 'React', en: 'React' },
  tailwind: { ar: 'Tailwind', en: 'Tailwind' },
  bilingual: { ar: 'ثنائي اللغة', en: 'Bilingual' },
} as const satisfies Record<string, Record<Lang, string>>;

/** One sentence per tag: what the tool is and what it does in a project. Shown on project and tag pages. */
export const tagInfo = {
  html: {
    ar: 'اللغة التي تعطي كل صفحة ويب بنيتها: العناوين والفقرات والروابط والقوائم والصور والجداول.',
    en: 'The language that gives every web page its structure: headings, paragraphs, links, lists, images and tables.',
  },
  css: {
    ar: 'اللغة التي تتحكم في شكل الصفحة: الألوان والخطوط والمسافات، وكيف يتغير التصميم بين الهاتف والشاشة الكبيرة.',
    en: 'The language that controls how a page looks: colours, fonts, spacing, and how the layout changes between a phone and a large screen.',
  },
  astro: {
    ar: 'أداة لبناء مواقع سريعة، تحوّل الصفحات إلى HTML جاهز قبل النشر ولا ترسل JavaScript إلا حيث يلزم.',
    en: 'A tool for building fast websites that turns pages into ready-made HTML before publishing, and sends JavaScript only where it is needed.',
  },
  react: {
    ar: 'مكتبة JavaScript لبناء الواجهات من مكونات صغيرة قابلة لإعادة الاستخدام، مثل الأزرار والبطاقات والنماذج.',
    en: 'A JavaScript library for building interfaces from small reusable components, such as buttons, cards and forms.',
  },
  tailwind: {
    ar: 'طريقة لكتابة CSS بأصناف صغيرة جاهزة داخل HTML، تجعل التصميم متناسقاً وسريع التعديل.',
    en: 'A way to write CSS with small ready-made classes inside the HTML, which keeps the design consistent and quick to change.',
  },
  bilingual: {
    ar: 'موقع يعمل بالعربية من اليمين لليسار وبالإنجليزية من اليسار لليمين، مع زر للتبديل بين اللغتين.',
    en: 'A site that works in Arabic from right to left and in English from left to right, with a button to switch between them.',
  },
} as const satisfies Record<keyof typeof tags, Record<Lang, string>>;

export type TagId = keyof typeof tags;

/** Text that must exist in both Arabic and English. */
type Localized = Record<Lang, string>;

export interface Project {
  /** The project page URL: /en/project/<slug>/. Lowercase, words joined by dashes. */
  slug: string;
  title: Localized;
  summary: Localized;
  /** Why the project exists: the problem or goal, in a short paragraph (3 to 4 sentences). */
  goal: Localized;
  /** What a visitor finds on the site, one line each. */
  features: Record<Lang, readonly string[]>;
  /** What I did, one short line each. */
  points: Record<Lang, readonly string[]>;
  /** What the project taught me, one line each. */
  learned: Record<Lang, readonly string[]>;
  tags: readonly TagId[];
  /** Live site or code, if public. */
  url?: string;
  /** Where the code lives, e.g. a GitHub folder. */
  source?: string;
}

export const projects = [
  {
    slug: 'bayt-al-qahwa',
    title: { ar: 'بيت القهوة', en: 'Bayt Al Qahwa' },
    summary: {
      ar: 'موقع لمقهى صغير في الحي: القائمة والأسعار ومواعيد العمل والعنوان، مع وضع ليلي.',
      en: 'A site for a small neighborhood coffee house: menu, prices, opening hours and address, with a dark mode.',
    },
    goal: {
      ar: 'كثير من المقاهي الصغيرة ليس لها موقع على الإطلاق، بل صفحة على وسائل التواصل تضيع فيها القائمة ومواعيد العمل بين المنشورات. أردت صفحة واحدة بسيطة يفتحها الزبون على هاتفه، فيعرف خلال ثوانٍ ماذا يقدّم المقهى وبكم، ومتى يفتح، وكيف يصل إليه. وكان على التصميم أن يكون دافئاً مثل المقهى نفسه، وأن يبقى سهل القراءة في ضوء النهار وفي الليل.',
      en: 'Many small cafés have no website at all, only a social media page where the menu and opening hours get lost between posts. I wanted one simple page that a customer can open on their phone and, in a few seconds, see what the café serves, what it costs, when it is open and how to find it. The design had to feel warm, like the café itself, and stay easy to read in daylight and at night.',
    },
    features: {
      ar: [
        'واجهة ترحيبية فيها سطر قصير عن المقهى وزر ينقلك مباشرة إلى القائمة.',
        'قائمة من ستة أصناف، من القهوة العربية بالهيل والزعفران إلى الكنافة والتمر، ولكل صنف وصف قصير وسعره.',
        'مواعيد العمل في جدول واضح، ومواعيد يوم الجمعة المختلفة في سطر خاص بها.',
        'العنوان مع علامة مميزة قريبة، حتى يعرف الزائر أين يذهب بالضبط.',
        'وضع فاتح وآخر داكن، ورسمة فنجان قهوة مرسومة بالكود (SVG) بدل صورة ثقيلة التحميل.',
      ],
      en: [
        'A welcoming hero with a short line about the café and a button that jumps straight to the menu.',
        'A menu of six items, from Arabic coffee with cardamom and saffron to kunafa and dates, each with a short note and its price.',
        'Opening hours in a clear table, with Friday’s different times on a row of their own.',
        'The address with a nearby landmark, so visitors know exactly where to go.',
        'A light and a dark theme, and a coffee cup drawn in code (SVG) instead of a heavy picture.',
      ],
    },
    points: {
      ar: [
        'صممت الصفحة بألوان وخطوط خاصة بالمقهى.',
        'جعلتها تعمل على الهاتف وتحترم إعدادات الوضع الليلي وتقليل الحركة.',
      ],
      en: [
        'Designed the page with the café’s own colours and fonts.',
        'Made it work on phones and respect dark mode and reduced-motion settings.',
      ],
    },
    learned: {
      ar: [
        'أن أخطط الصفحة حول ما يحتاجه الزائر أولاً: القائمة، ثم المواعيد، ثم العنوان.',
        'أن أستخدم بنية HTML الصحيحة، مثل القوائم للأصناف والجدول للمواعيد، حتى تفهم الصفحةَ برامجُ قراءة الشاشة ومحركاتُ البحث.',
        'أن أبني بـ React وTailwind باستخدام مكونات جاهزة، وأمنحها ألوان المقهى الخاصة.',
        'أن أحترم إعدادات الزائر على جهازه: الوضع الداكن وتقليل الحركة.',
      ],
      en: [
        'How to plan a page around what a visitor needs first: the menu, then the hours, then the address.',
        'How to use the right HTML structure, like a list for the menu and a table for the hours, so screen readers and search engines understand the page.',
        'How to build with React and Tailwind using ready-made components, and give them the café’s own colours.',
        'How to respect the settings on a visitor’s device: dark mode and reduced motion.',
      ],
    },
    tags: ['html', 'css', 'react', 'tailwind'],
    source: 'https://github.com/nouru010/tamakkan/tree/day-05-cycle-1-nouru010/day-05/cycle-1/nouru010',
  },
  {
    slug: 'portfolio',
    title: { ar: 'معرض أعمالي', en: 'This portfolio' },
    summary: {
      ar: 'هذا الموقع: بالعربية والإنجليزية، مع نموذج تواصل وزر واتساب.',
      en: 'This site: in Arabic and English, with a contact form and a WhatsApp button.',
    },
    goal: {
      ar: 'احتجت مكاناً واحداً أعرض فيه أعمالي على من قد يرغب في العمل معي، بلغتي وبالإنجليزية. العربية لغتي الأولى، لذلك هي اللغة الافتراضية، ويتحول التصميم كله من اليمين إلى اليسار. وكان على الموقع أيضاً أن يكون سريعاً على الهاتف حتى مع اتصال ضعيف، وأن يجعل التواصل معي ممكناً بلمسة واحدة.',
      en: 'I needed one place to show my work to people who might want to work with me, in my own language and in English. Arabic is my first language, so it is the default and the whole layout flips from right to left. The site also had to be fast on a phone, even on a slow connection, and make it possible to reach me in one tap.',
    },
    features: {
      ar: [
        'كل صفحة بالعربية والإنجليزية، مع زر يفتح الصفحة نفسها باللغة الأخرى ويتذكر اختيارك.',
        'قائمة مشاريع يمكن تصفيتها حسب الأداة، وصفحة لكل مشروع تحكي قصته.',
        'نموذج تواصل يتحقق من كل حقل قبل الإرسال، مع روابط واتساب والبريد والهاتف.',
        'سيرة ذاتية قابلة للتحميل، ووضع فاتح وداكن يتبع إعدادات جهازك.',
        'انتقالات ناعمة بين الصفحات وحركات عند التمرير بمكتبة GSAP، تتحول إلى ظهور بسيط إذا طلب جهازك تقليل الحركة.',
      ],
      en: [
        'Every page in Arabic and English, with a button that opens the same page in the other language and remembers your choice.',
        'A list of projects you can filter by tool, and a page for each project that tells its story.',
        'A contact form that checks each field before sending, plus WhatsApp, email and phone links.',
        'A CV you can download, and a light and dark theme that follows your device.',
        'Smooth page transitions and scroll animations made with GSAP, which become a simple fade when your device asks for less motion.',
      ],
    },
    points: {
      ar: [
        'بنيت الصفحات بلغتين، من اليمين لليسار ومن اليسار لليمين.',
        'أضفت نموذج تواصل يتحقق من الحقول قبل الإرسال.',
      ],
      en: [
        'Built every page in two languages, right to left and left to right.',
        'Added a contact form that checks each field before sending.',
      ],
    },
    learned: {
      ar: [
        'أن أبني موقعاً بـ Astro فتكون الصفحات HTML بسيطة وسريعة، وأضيف JavaScript فقط حيث يلزم.',
        'أن أصمم لاتجاهين في الوقت نفسه، من اليمين لليسار ومن اليسار لليمين، باستخدام البداية والنهاية بدل اليمين واليسار.',
        'أن أجعل الموقع سهل الاستخدام للجميع: ترتيب واضح للعناوين، وتباين جيد للألوان، وأزرار كبيرة بما يكفي للمس.',
        'أن أساعد محركات البحث ومعاينات المشاركة بوصف لكل صفحة وخريطة للموقع وبيانات منظمة.',
      ],
      en: [
        'How to build a site with Astro so pages are plain, fast HTML, adding JavaScript only where it is needed.',
        'How to design for right to left and left to right at the same time, using start and end instead of left and right.',
        'How to make a site easy for everyone to use: a clear heading order, readable contrast and buttons big enough to tap.',
        'How to help search engines and share previews with a description for each page, a sitemap and structured data.',
      ],
    },
    tags: ['astro', 'tailwind', 'bilingual'],
    url: '/',
    source: 'https://github.com/nouru010/tamakkan/tree/day-05-cycle-2-nouru010/day-05/cycle-2/nouru010',
  },
  {
    slug: 'html-web-project',
    title: { ar: 'مشروع ويب بلغة HTML', en: 'HTML Web Project' },
    summary: {
      ar: 'موقع متعدد الصفحات بلغة HTML، منظم وسهل التصفح.',
      en: 'A multi-page website in HTML, structured and easy to navigate.',
    },
    goal: {
      ar: 'بنيت هذا الموقع بلغة HTML وحدها، دون أي إطار عمل. كان الهدف أن أفهم كيف يُبنى الموقع من الأساس: كيف ترتبط الصفحات ببعضها، وكيف يُنظَّم المحتوى ليسهل على القارئ تصفحه، وكيف يعرض المتصفح كل عنصر. بناؤه بيدي دون أدوات تقوم بالعمل عني أعطاني الأساس الذي ما زلت أستخدمه في كل مشروع.',
      en: 'I built this website with HTML alone, without any framework. The aim was to understand how a website is put together from the ground up: how pages link to each other, how content is organised so a reader can scan it, and how the browser shows each element. Building it by hand, with no tools doing the work for me, gave me the foundation I still use in every project.',
    },
    features: {
      ar: [
        'عدة صفحات تربطها قائمة تنقّل، حتى يتنقل الزائر بينها بسهولة.',
        'عناوين تعطي كل صفحة مخططاً واضحاً، من العنوان الرئيسي إلى الأقسام الأصغر.',
        'قوائم للمعلومات المتشابهة، وجداول للمعلومات التي لها صفوف وأعمدة.',
        'صور موضوعة داخل المحتوى بجانب النص.',
        'روابط بين الصفحات وإلى مصادر خارجية.',
      ],
      en: [
        'Several pages joined by a navigation menu, so a visitor can move between them easily.',
        'Headings that give each page a clear outline, from the main title down to smaller sections.',
        'Lists for related information, and tables for information that has rows and columns.',
        'Images placed inside the content, next to the text they belong to.',
        'Links between the pages and to outside resources.',
      ],
    },
    points: {
      ar: [
        'بنيت موقعاً باستخدام HTML بصفحات منظّمة وسهلة التصفح.',
        'نظّمت محتوى الصفحات بالعناوين والروابط والقوائم والصور والجداول.',
      ],
      en: [
        'Built a website using HTML, creating structured and easy-to-navigate web pages.',
        'Organized page content with headings, links, lists, images and tables.',
      ],
    },
    learned: {
      ar: [
        'كيف تعمل عناصر HTML معاً لتكوّن صفحة، ولماذا يهم اختيار العنصر المناسب.',
        'أن أخطط بنية الموقع قبل كتابة الكود، حتى يبقى التنقل بسيطاً.',
        'أن البنية النظيفة تجعل الصفحة أسهل قراءةً للناس ولبرامج قراءة الشاشة ولمحركات البحث.',
        'الأساس الذي سمح لي لاحقاً بالانتقال إلى CSS وTailwind وAstro.',
      ],
      en: [
        'How HTML elements work together to form a page, and why choosing the right element matters.',
        'How to plan a site’s structure before writing code, so navigation stays simple.',
        'How clean structure makes a page easier to read for people, for screen readers and for search engines.',
        'The foundation that later let me move on to CSS, Tailwind and Astro.',
      ],
    },
    tags: ['html'],
  },
] as const satisfies readonly Project[];

/** Tags that at least one project uses, in the order they are declared above. */
export const usedTags = (Object.keys(tags) as TagId[]).filter((tag) =>
  projects.some((p) => (p.tags as readonly TagId[]).includes(tag)),
);
