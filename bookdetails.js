/* =====================================================
   NAYI BOOK ADD KARNI HO TO:
   Neeche list me ek { ... }, block copy-paste karo
   aur details badal do. Baaki sab apne aap ho jayega.

   image   : book ki photo ka path (images folder me rakho)
   price   : sirf number likho (199)
   language: badge me dikhega (khali chhodo to badge nahi dikhega)
   buyLink : Buy click par ye link naye tab me khulega
   ===================================================== */

const BOOKS = [
  {
    title: "Man ka lalach ",
    image: "./b10.png",
    price: 199,
    oldPrice: 299,
    category: "Self Growth",
    language: "Hindi",
    keywords : ["man ka lalach", "lalach", "man", "greed", "desire", "self control", "discipline"],
    buyLink: "https://pages.razorpay.com/Mankalalach"
  },

   {
    title: "The Confidence",
    image: "./con.png",
    price: 99,
    oldPrice: 149,
    category: "Self-Improvement",
    language: "Hindi",
    keywords: ["the confidence", "confidence", "self confidence", "personality development", "self growth", "fear", "self esteem"],
    buyLink: "https://rzp.io/rzp/TheConfidence"
   },
/*  {
    title: "The Laws of human nature",
    image: "/image /b2.png",
    price: 199,
    oldPrice: 249,
    category: "Psychology",
    language: "Hindi",
    keywords: ["the laws of human nature", "human nature", "psychology", "human behavior", "emotions", "personality", "nature"],
    buyLink: "https://example.com/buy/ikigai-2"
  },
  {
    title: "How to talk to anyone",
    image: "/image /b3.png",
    price: 229,
    oldPrice: 349,
    category: "Communication",
    language: "Hindi",
    keywords: ["how to talk to anyone", "communication", "conversation", "speaking", "confidence", "body language", "social skills"],
    buyLink: "https://example.com/buy/book3"
  },
  {
    title: "The power of habit",
    image: "/image /b4.png",
    price: 249,
    oldPrice: 399,
    category: "Habits",
    language: "Hindi",
    keywords: ["the power of habit", "power of habit", "habits", "routine", "discipline", "consistency", "behavior"],
    buyLink: "https://example.com/buy/book4"
  },
  {
    title: "The 48 Law of power",
  image: "/image /b5.png",
  price: 249,
  oldPrice: 349,
  category: "Power",
  language: "Hindi",
  keywords: ["the 48 law of power", "48 laws of power", "power", "influence", "strategy", "leadership", "persuasion"],
  buyLink: "https://example.com/buy/book4"
  },*/
  {
    title: "Khud ka nirmaan",
  image: "./b12.png",
  price: 99,
  oldPrice: 199,
  category: "Self Growth",
    language: "Hindi",
    keywords: [
      "self development", "self improvement", "personality development", "personal growth", "confidence", "success mindset", "self awareness", "life transformation",
      "khud ka nirmaan", "khud ko badlo", "personality kaise banaye", "confidence badhao", "soch ko badlo", "successful kaise bane", "khud ko samjho", "nayi zindagi",
      "आत्मनिर्माण", "खुद को बदलना", "व्यक्तित्व विकास", "आत्मविश्वास", "सफलता की सोच", "खुद को समझना", "जीवन में बदलाव", "आत्मविकास"
    ],
  buyLink: "https://pages.razorpay.com/Khudkanirman"
  },/*
  {
    title: "Musafir Café",
    image: "/image /b7.png",
    price: 199,
    oldPrice: 299,
    category: "Novel",
    language: "Hindi",
    keywords: ["musafir café", "musafir cafe", "musafir", "cafe", "love", "life journey", "novel"],
    buyLink: "https://example.com/buy/book4"
  },
  {
    title: "Psychology of money",
    image: "/image /b8.png",
    price: 199,
    oldPrice: 279,
    category: "Money",
    language: "Hindi",
    keywords: ["psychology of money", "psychology", "money", "paisa", "wealth", "finance", "investing"],
    buyLink: "https://example.com/buy/book4"
  },*/
  {
    title: "The art of comunication",
    image: "./1797956060820.png",
    price: 99,
    oldPrice: 199,
    category: "communication",
    keywords: ["prem yatra", "prem", "yatra", "love", "relationship", "romance", "love story"],
    language: "Hindi",
    buyLink: "https://rzp.io/rzp/theartofcomunication"
  },/*
  {
    title: "Focus on ",
    image: "/image /b1.png",
    price: 199,
    oldPrice: 299,
    category: "Focus",
    language: "Hindi",
    keywords: ["focus on", "focus", "concentration", "attention", "productivity", "deep work", "goals"],
    buyLink: "https://example.com/buy/book4"
  },*/
  {
    title: "Prime soul",
    image: "./b11.png",
    price: 199,
    oldPrice: 280,
    category: "Self - improvement",
    language: "Hindi",
    keywords: ["prime soul", "prime", "soul", "mindset", "self growth", "success", "discipline"],
    buyLink: "https://pages.razorpay.com/pl_ToC6YPswhXkNS5/view"
  },/*
  {
    title: "Ikigai",
    image: "/image /b6.png",
    price: 199,
    oldPrice: 299,
    category: "Life Purpose",
    language: "Hindi",
    keywords: ["ikigai", "life purpose", "purpose", "happiness", "passion", "meaningful life", "lifestyle"],
    buyLink: "https://example.com/buy/book4"
  },{
    title: "The secret",
    image: "/image /b13.png",
    price: 199,
    oldPrice: 279,
    category: "Mindset",
    language: "Hindi",
    keywords: ["the secret", "secret", "manifestation", "law of attraction", "positive thinking", "belief", "visualization"],
    buyLink: "https://example.com/buy/book4"
  },{
    title: "The one think",
    image: "/image /b14.png",
    price: 199,
    oldPrice: 279,
    category: "Productivity",
    language: "Hindi",
    keywords: ["the one think", "one thing", "focus", "priority", "productivity", "goals", "time management"],
    buyLink: "https://example.com/buy/book4"
  },{
    title: "Atomic habit",
    image: "/image /b15.png",
    price: 199,
    oldPrice: 279,
    category: "Habits",
    language: "Hindi",
    keywords: ["atomic habit", "atomic habits", "habits", "small changes", "routine", "consistency", "discipline"],
    buyLink: "https://example.com/buy/book4"
  },{
    title: "The intelligent investor",
    image: "/image /b16.png",
    price: 199,
    oldPrice: 279,
    category: "Investment",
    language: "Hindi",
    keywords: ["the intelligent investor", "intelligent investor", "investor", "investing", "stock market", "value investing", "finance"],
    buyLink: "https://example.com/buy/book4"
  },{
    title: "the 5 AM club",
    image: "/image /bccl.png",
    price: 199,
    oldPrice: 279,
    category: "Productivity",
    language: "Hindi",
    keywords: ["the 5 am club", "5 am club", "morning routine", "discipline", "productivity", "time management", "success"],
    buyLink: "https://example.com/buy/book4"
  },{
    title: "Big thinks",
    image: "/image /sb.png",
    price: 199,
    oldPrice: 279,
    category: "Mindset",
    language: "Hindi",
    keywords: ["big thinks", "big thinking", "mindset", "ambition", "success", "goals", "personal growth"],
    buyLink: "https://example.com/buy/book4"
  },{
    title: "The law of attraction",
    image: "/image /b22.png",
    price: 199,
    oldPrice: 279,
    category: "Manifestation",
    language: "Hindi",
    keywords: ["the law of attraction", "law of attraction", "attraction", "manifestation", "positive thinking", "visualization", "belief"],
    buyLink: "https://example.com/buy/book4"
  },{
    title: "The law of attraction",
    image: "/image /b23.png",
    price: 199,
    oldPrice: 279,
    category: "Manifestation",
    language: "Hindi",
    keywords: [""],
    buyLink: "https://example.com/buy/book4"
  },*/
];
