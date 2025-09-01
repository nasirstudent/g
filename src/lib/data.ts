export type Language = 'bn' | 'en';

export const translations = {
  bn: {
    appName: 'ডিজিটাল বাংলাদেশ হাব',
    nav: {
      home: 'হোম',
      sectors: 'সেক্টরসমূহ',
      blog: 'ব্লগ',
      resources: 'রিসোর্স',
    },
    newsletter: {
        title: "আমাদের নিউজলেটারে সাবস্ক্রাইব করুন",
        description: "ডিজিটাল বিশ্বের সর্বশেষ আপডেট, টিপস এবং সুযোগ সরাসরি আপনার ইনবক্সে পান।",
        placeholder: "আপনার ইমেইল",
        button: "সাবস্ক্রাইব করুন",
    }
  },
  en: {
    appName: 'Digital Bangladesh Hub',
    nav: {
      home: 'Home',
      sectors: 'Sectors',
      blog: 'Blog',
      resources: 'Resources',
    },
    newsletter: {
        title: "Subscribe to our Newsletter",
        description: "Get the latest updates, tips, and opportunities in the digital world directly to your inbox.",
        placeholder: "Your email",
        button: "Subscribe",
    }
  },
};

export type Translations = typeof translations;

type Content = {
  title: string;
  shortDescription?: string;
  description?: string;
  overview?: string;
  benefits?: string[];
  subCategories?: { title: string; description: string; link: string }[];
  excerpt?: string;
  content?: string;
  tags?: string[];
  company?: string;
};

type Translatable<T> = {
  id: number;
  slug: string;
  image: string;
  bn: T;
  en: T;
};

export const sectors: Translatable<Content>[] = [
  {
    id: 1,
    slug: 'freelancing',
    image: 'https://picsum.photos/1200/400',
    bn: {
      title: 'ফ্রিল্যান্সিং',
      shortDescription: 'গ্রাফিক্স, ওয়েব ডেভ, ভিডিও এডিটিং এর মত কাজ করে অনলাইনে আয় করুন।',
      overview: 'ফ্রিল্যান্সিং হলো এমন একটি পেশা যেখানে আপনি কোনো নির্দিষ্ট কোম্পানির অধীনে না থেকে স্বাধীনভাবে কাজ করতে পারেন।',
      benefits: ['স্বাধীন কাজের পরিবেশ', 'সময়ের স্বাধীনতা', 'বৈদেশিক মুদ্রা আয়'],
      subCategories: [
        { title: 'গ্রাফিক ডিজাইন', description: 'লোগো, ব্যানার, পোস্টার ডিজাইন।', link: '#' },
        { title: 'ওয়েব ডেভেলপমেন্ট', description: 'ওয়েবসাইট ও ওয়েব অ্যাপ্লিকেশন তৈরি।', link: '#' },
        { title: 'ভিডিও এডিটিং', description: 'ইউটিউব, ফেসবুকের জন্য ভিডিও সম্পাদনা।', link: '#' },
      ],
    },
    en: {
      title: 'Freelancing',
      shortDescription: 'Earn online through graphics, web dev, video editing, and more.',
      overview: 'Freelancing is a profession where you can work independently without being tied to a specific company.',
      benefits: ['Independent work environment', 'Time flexibility', 'Earn foreign currency'],
      subCategories: [
        { title: 'Graphic Design', description: 'Logo, banner, poster design.', link: '#' },
        { title: 'Web Development', description: 'Creating websites and web applications.', link: '#' },
        { title: 'Video Editing', description: 'Editing videos for YouTube, Facebook.', link: '#' },
      ],
    },
  },
  {
    id: 2,
    slug: 'online-education',
    image: 'https://picsum.photos/1200/400',
    bn: {
      title: 'অনলাইন শিক্ষা',
      shortDescription: 'ঘরে বসে নতুন দক্ষতা অর্জন করুন এবং আপনার জ্ঞান বাড়ান।',
      overview: 'অনলাইন শিক্ষা প্ল্যাটফর্মগুলো ঘরে বসে মানসম্মত শিক্ষা গ্রহণের সুযোগ করে দিয়েছে।',
      benefits: ['সহজলভ্য শিক্ষা', 'বিশ্বমানের কোর্স', 'দক্ষতা বৃদ্ধি'],
    },
    en: {
      title: 'Online Education',
      shortDescription: 'Acquire new skills and enhance your knowledge from home.',
      overview: 'Online education platforms provide opportunities to receive quality education from home.',
      benefits: ['Accessible education', 'World-class courses', 'Skill enhancement'],
    },
  },
  {
    id: 3,
    slug: 'e-commerce',
    image: 'https://picsum.photos/1200/400',
    bn: {
      title: 'ই-কমার্স ও ব্যবসা',
      shortDescription: 'অনলাইনে নিজের পণ্য বিক্রি করুন বা প্রতিষ্ঠিত প্ল্যাটফর্মে দোকান খুলুন।',
      overview: 'ই-কমার্স প্ল্যাটফর্ম ব্যবহার করে সহজেই অনলাইনে পণ্য কেনা-বেচা করা যায়।',
      benefits: ['কম খরচে ব্যবসা শুরু', 'বৃহৎ ক্রেতা গোষ্ঠী', 'ব্যবসার প্রসার'],
    },
    en: {
      title: 'E-commerce & Business',
      shortDescription: 'Sell your own products online or open a shop on established platforms.',
      overview: 'E-commerce platforms make it easy to buy and sell products online.',
      benefits: ['Low-cost business startup', 'Large customer base', 'Business expansion'],
    },
  },
  {
    id: 4,
    slug: 'telemedicine',
    image: 'https://picsum.photos/1200/400',
    bn: {
      title: 'টেলিমেডিসিন',
      shortDescription: 'অনলাইনের মাধ্যমে ঘরে বসেই বিশেষজ্ঞ ডাক্তারের পরামর্শ নিন।',
      overview: 'টেলিমেডিসিন সেবার মাধ্যমে দেশের যেকোনো প্রান্ত থেকে বিশেষজ্ঞ ডাক্তারের পরামর্শ পাওয়া সম্ভব।',
      benefits: ['সহজে ডাক্তারের পরামর্শ', 'সময় ও খরচ সাশ্রয়', 'জরুরী স্বাস্থ্যসেবা'],
    },
    en: {
      title: 'Telemedicine',
      shortDescription: 'Get expert doctor consultations from the comfort of your home.',
      overview: 'Telemedicine services make it possible to get expert medical advice from anywhere in the country.',
      benefits: ['Easy doctor consultations', 'Saves time and money', 'Emergency healthcare'],
    },
  },
  {
    id: 5,
    slug: 'ott-entertainment',
    image: 'https://picsum.photos/1200/400',
    bn: {
      title: 'ওটিটি ও বিনোদন',
      shortDescription: 'বিশ্বের সেরা সিনেমা, সিরিজ ও টিভি শো উপভোগ করুন।',
      overview: 'ওটিটি (ওভার-দ্য-টপ) প্ল্যাটফর্মগুলো বিনোদনের জগতে নতুন দিগন্ত উন্মোচন করেছে।',
      benefits: [' وسیع مواد کی رینج', 'اپنی سہولت کے مطابق دیکھیں', 'ایکسکلوسیو مواد'],
    },
    en: {
      title: 'OTT & Entertainment',
      shortDescription: 'Enjoy the world\'s best movies, series, and TV shows.',
      overview: 'OTT (Over-the-Top) platforms have opened new horizons in the world of entertainment.',
      benefits: ['Wide range of content', 'Watch at your convenience', 'Exclusive content'],
    },
  },
];

export const posts: Translatable<Content>[] = [
    {
      id: 1,
      slug: 'freelancing-tips-for-beginners',
      image: 'https://picsum.photos/600/400',
      bn: {
        title: 'নতুনদের জন্য ফ্রিল্যান্সিং টিপস',
        excerpt: 'ফ্রিল্যান্সিং জগতে সফল হতে চান? নতুন হিসেবে আপনার যা যা জানা প্রয়োজন, তার একটি পূর্ণাঙ্গ গাইডলাইন।',
        content: 'ফ্রিল্যান্সিং বর্তমান সময়ে তরুণদের কাছে একটি আকর্ষণীয় পেশা। এখানে নিজের দক্ষতা ব্যবহার করে ঘরে বসেই আয় করা সম্ভব। তবে নতুনদের জন্য এই পথটি সহজ নয়। প্রথমে নিজের একটি নির্দিষ্ট দক্ষতা তৈরি করতে হবে, যেমন- গ্রাফিক ডিজাইন, কন্টেন্ট রাইটিং বা ওয়েব ডেভেলপমেন্ট। এরপর Upwork, Fiverr-এর মতো প্ল্যাটফর্মে একটি আকর্ষণীয় প্রোফাইল তৈরি করতে হবে। প্রথমদিকে ছোট ছোট কাজ দিয়ে শুরু করে অভিজ্ঞতা অর্জন করা এবং ক্লায়েন্টের সাথে ভালো সম্পর্ক বজায় রাখা খুবই জরুরি। সফল ফ্রিল্যান্সার হতে হলে صبر, অধ্যাবসায় এবং ক্রমাগত শেখার মানসিকতা থাকা প্রয়োজন।',
      },
      en: {
        title: 'Freelancing Tips for Beginners',
        excerpt: 'Want to succeed in the world of freelancing? A complete guideline for what you need to know as a beginner.',
        content: 'Freelancing is an attractive profession for young people today. Here, it is possible to earn from home using your own skills. However, this path is not easy for beginners. First, you need to build a specific skill, such as graphic design, content writing, or web development. Then, you need to create an attractive profile on platforms like Upwork and Fiverr. It is very important to start with small jobs to gain experience and maintain good relationships with clients. To become a successful freelancer, you need patience, perseverance, and a mindset of continuous learning.',
      },
    },
    {
        id: 2,
        slug: 'ecommerce-growth-in-bangladesh',
        image: 'https://picsum.photos/600/401',
        bn: {
          title: 'বাংলাদেশে ই-কমার্সের ক্রমবর্ধমান প্রসার',
          excerpt: 'কীভাবে বাংলাদেশের ই-কমার্স সেক্টর দ্রুতগতিতে বৃদ্ধি পাচ্ছে এবং এখানে আপনার ব্যবসার সুযোগ কী কী?',
          content: 'গত এক দশকে বাংলাদেশে ই-কমার্স সেক্টর অভাবনীয় সাফল্য অর্জন করেছে। Daraz, AjkerDeal, Chaldal-এর মতো প্ল্যাটফর্মগুলো মানুষের কেনাকাটার অভ্যাস পরিবর্তন করে দিয়েছে। বিশেষ করে করোনা মহামারীর সময়ে এর প্রয়োজনীয়তা আরও বৃদ্ধি পায়। বর্তমানে পোশাক, ইলেকট্রনিক্স থেকে শুরু করে নিত্যপ্রয়োজনীয় পণ্য সবকিছুই অনলাইনে পাওয়া যাচ্ছে। Facebook-এর মাধ্যমেও একটি বড় অংশ তাদের ব্যবসা পরিচালনা করছে। সরকারের ডিজিটাল বাংলাদেশ নীতির ফলে ইন্টারনেট সহজলভ্য হওয়ায় এবং মোবাইল ব্যাংকিংয়ের প্রসারের কারণে ই-কমার্সের এই বৃদ্ধি সম্ভব হয়েছে। এই সেক্টরে নতুন উদ্যোক্তাদের জন্য এখনও প্রচুর সুযোগ রয়েছে।',
        },
        en: {
          title: 'The Growing Expansion of E-commerce in Bangladesh',
          excerpt: 'How is the e-commerce sector in Bangladesh growing rapidly and what are the business opportunities for you?',
          content: 'In the last decade, the e-commerce sector in Bangladesh has achieved incredible success. Platforms like Daraz, AjkerDeal, and Chaldal have changed people\'s shopping habits. Its importance grew even more during the Corona pandemic. Currently, everything from clothing and electronics to daily necessities is available online. A large number of businesses are also operating through Facebook. This growth in e-commerce has been possible due to the government\'s Digital Bangladesh policy, which has made the internet more accessible, and the expansion of mobile banking. There are still plenty of opportunities for new entrepreneurs in this sector.',
        },
      },
      {
        id: 3,
        slug: 'future-of-edtech',
        image: 'https://picsum.photos/600/402',
        bn: {
          title: 'এড-টেকের ভবিষ্যৎ: অনলাইন শিক্ষার নতুন দিগন্ত',
          excerpt: 'কৃত্রিম বুদ্ধিমত্তা, ভার্চুয়াল রিয়ালিটি কীভাবে অনলাইন শিক্ষাকে আরও এক ধাপ এগিয়ে নিয়ে যাবে?',
          content: 'শিক্ষা প্রযুক্তি বা এড-টেক বিশ্বজুড়ে শিক্ষা ব্যবস্থায় বিপ্লব ঘটাচ্ছে। 10 Minute School, Shikho-এর মতো প্ল্যাটফর্মগুলো বাংলাদেশের শিক্ষার্থীদের জন্য মানসম্মত শিক্ষা নিশ্চিত করছে।未来的教育科技将更加个性化。人工智能 (AI) ব্যবহার করে প্রত্যেক শিক্ষার্থীর প্রয়োজন অনুযায়ী কাস্টমাইজড লার্নিং প্ল্যান তৈরি করা হবে। ভার্চুয়াল রিয়ালিটি (VR) এবং অগমেন্টেড রিয়ালিটি (AR) ব্যবহার করে শিক্ষার্থীরা জটিল বিষয়গুলো আরও সহজে এবং আকর্ষণীয়ভাবে শিখতে পারবে। গემიফিকেশন অর্থাৎ খেলার মাধ্যমে শিক্ষা, এটিকে আরও মজাদার করে তুলবে। অনলাইন শিক্ষার এই অগ্রগতির ফলে প্রত্যন্ত অঞ্চলের শিক্ষার্থীরাও বিশ্বমানের শিক্ষা গ্রহণের সুযোগ পাবে।',
        },
        en: {
          title: 'The Future of Ed-Tech: A New Horizon for Online Education',
          excerpt: 'How will Artificial Intelligence and Virtual Reality take online education one step further?',
          content: 'Education technology, or Ed-Tech, is revolutionizing education systems worldwide. Platforms like 10 Minute School and Shikho are ensuring quality education for students in Bangladesh. The future of educational technology will be more personalized. Artificial Intelligence (AI) will be used to create customized learning plans according to each student\'s needs. Using Virtual Reality (VR) and Augmented Reality (AR), students will be able to learn complex subjects more easily and in an engaging way. Gamification, or learning through play, will make it more fun. This advancement in online education will provide students in remote areas with the opportunity to receive world-class education.',
        },
      }
  ];

  export const jobs: Translatable<Content>[] = [
    {
        id: 1,
        slug: "virtual-assistant",
        image: "",
        bn: {
            title: "ভার্চুয়াল অ্যাসিস্ট্যান্ট",
            company: "Upwork/Fiverr",
            tags: ["Remote", "Part-time", "Admin"]
        },
        en: {
            title: "Virtual Assistant",
            company: "Upwork/Fiverr",
            tags: ["Remote", "Part-time", "Admin"]
        }
    },
    {
        id: 2,
        slug: "social-media-manager",
        image: "",
        bn: {
            title: "সোশ্যাল মিডিয়া ম্যানেজার",
            company: "বিভিন্ন স্টার্টআপ",
            tags: ["Marketing", "Full-time"]
        },
        en: {
            title: "Social Media Manager",
            company: "Various Startups",
            tags: ["Marketing", "Full-time"]
        }
    },
    {
        id: 3,
        slug: "data-entry-operator",
        image: "",
        bn: {
            title: "ডাটা এন্ট্রি অপারেটর",
            company: "Freelancer.com",
            tags: ["Data Entry", "Flexible"]
        },
        en: {
            title: "Data Entry Operator",
            company: "Freelancer.com",
            tags: ["Data Entry", "Flexible"]
        }
    },
    {
        id: 4,
        slug: "content-writer-bangla",
        image: "",
        bn: {
            title: "কন্টেন্ট রাইটার (বাংলা)",
            company: "বিভিন্ন ব্লগ ও মিডিয়া",
            tags: ["Writing", "Remote", "Freelance"]
        },
        en: {
            title: "Content Writer (Bangla)",
            company: "Various Blogs & Media",
            tags: ["Writing", "Remote", "Freelance"]
        }
    }
  ];

  export const resources: Translatable<Content>[] = [
    {
      id: 1,
      slug: '10-minute-school',
      image: 'https://picsum.photos/150/150',
      bn: {
        title: '10 Minute School',
        description: 'স্কুল, কলেজ ও বিশ্ববিদ্যালয় পর্যায়ের শিক্ষার্থীদের জন্য অনলাইন শিক্ষার অন্যতম জনপ্রিয় প্ল্যাটফর্ম।',
      },
      en: {
        title: '10 Minute School',
        description: 'One of the most popular online education platforms for school, college, and university students.',
      },
    },
    {
      id: 2,
      slug: 'bkash-app',
      image: 'https://picsum.photos/151/151',
      bn: {
        title: 'bKash App',
        description: 'বাংলাদেশের সবচেয়ে বড় মোবাইল ফিনান্সিয়াল সার্ভিস যা টাকা পাঠানো, পেমেন্ট ও অন্যান্য আর্থিক লেনদেন সহজ করে।',
      },
      en: {
        title: 'bKash App',
        description: 'The largest mobile financial service in Bangladesh that simplifies sending money, payments, and other financial transactions.',
      },
    },
    {
      id: 3,
      slug: 'upwork',
      image: 'https://picsum.photos/152/152',
      bn: {
        title: 'Upwork',
        description: 'বিশ্বের অন্যতম সেরা ফ্রিল্যান্সিং মার্কেটপ্লেস যেখানে বিভিন্ন ধরণের কাজ পাওয়া যায়।',
      },
      en: {
        title: 'Upwork',
        description: 'One of the world\'s top freelancing marketplaces offering a wide variety of jobs.',
      },
    },
    {
      id: 4,
      slug: 'daraz',
      image: 'https://picsum.photos/153/153',
      bn: {
        title: 'Daraz',
        description: 'বাংলাদেশের অন্যতম বৃহৎ ই-কমার্স প্ল্যাটফর্ম যেখানে লক্ষ লক্ষ পণ্য পাওয়া যায়।',
      },
      en: {
        title: 'Daraz',
        description: 'One of the largest e-commerce platforms in Bangladesh with millions of products.',
      },
    }
  ];