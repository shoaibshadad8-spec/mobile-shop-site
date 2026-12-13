
export const SHOP = {
  name: "كينج فون – شعيب",
  tagline: "صيانة موبايلات فورية",
  village: "بدوينة الغيط",

  whatsapp: "201157251575",
  phone: "01157251575",
  vodafoneCash: "01157251575",

  hours: "كل يوم من 9 صباحاً إلى 12 مساءً",

  address:
    "بين كوبري مخلوف ومدرسة حوض قرين الابتدائية، على الطريق الرئيسي",

  mapsUrl: "https://maps.app.goo.gl/jzhdACHLiubGPZSDA",

  signImage: "/sigo.jpg",
  shopPhoto: "/shop.jpeg",
};

// خدمات الصيانة
export const SERVICES = [
  { id: "s1", name: "تغيير شاشة", price: 600, from: true },
  { id: "s2", name: "تغيير بطارية", price: 200, from: true },
  { id: "s3", name: "فلتة شحن", price: 100, from: true },
  { id: "s4", name: "فلتة باور", price: 75, from: true },
  { id: "s5", name: "سوكت شحن", price: 70, from: true },
  { id: "s6", name: "مايك", price: 45, from: true },
  { id: "s7", name: "غطاء خلفي (ضهر)", price: 100, from: true },
  { id: "s8", name: "صيانة نوكيا", price: 45, from: true },

  // عروض صيانة نوكيا
  { id: "s9", name: "مايك نوكيا", price: 40, oldPrice: 50 },
  { id: "s10", name: "سماعة نوكيا", price: 40, oldPrice: 50 },
  { id: "s11", name: "سوكت شحن نوكيا", price: 40, oldPrice: 50 },
  { id: "s12", name: "شاشة نوكيا", price: 90, oldPrice: 100 },
];

// عروض تغيير الشاشات والبطاريات
// أسعار الشاشات شاملة التركيب والصيانة
export const OFFERS = [
  {
    id: "o1",
    name: "تغيير شاشة فئة متوسطة",
    oldPrice: 750,
    price: 690,
    gift: "سكرينة حماية هدية",
    type: "maintenance",
    includesInstallation: true,
    description: "السعر شامل تركيب الشاشة والصيانة",
  },
  {
    id: "o2",
    name: "تغيير شاشة فئة متوسطة",
    oldPrice: 650,
    price: 600,
    gift: "سكرينة حماية هدية",
    type: "maintenance",
    includesInstallation: true,
    description: "السعر شامل تركيب الشاشة والصيانة",
  },
  {
    id: "o3",
    name: "تغيير بطارية نوع أول",
    oldPrice: 350,
    price: 290,
    type: "maintenance",
    includesInstallation: true,
  },
  {
    id: "o4",
    name: "تغيير بطارية نوع تاني",
    oldPrice: 300,
    price: 250,
    type: "maintenance",
    includesInstallation: true,
  },
];

// بطاريات نوكيا
export const NOKIA_BATTERIES = [
  { id: "nb1", name: "بطارية نوكيا - نوع أول", price: 75 },
  { id: "nb2", name: "بطارية نوكيا - نوع تاني", price: 85 },
  { id: "nb3", name: "بطارية نوكيا - نوع تالت", price: 100 },
];

// المنتجات والإكسسوارات
export const PRODUCTS = {
  "جرابات": [
    { id: "p1", name: "جراب شفاف", price: 40 },
    { id: "p2", name: "جراب سيليكون ملون", price: 60 },
    { id: "p3", name: "جراب مقوّى ضد الصدمات", price: 90 },
  ],

  "سكرينات": [
    { id: "p4", name: "سكرينة عادية", price: 50 },
    { id: "p5", name: "سكرينة 9D حماية كاملة", price: 80 },
    { id: "p6", name: "سكرينة خصوصية", price: 100 },
  ],

  "شواحن وكابلات": [
    { id: "p7", name: "شاحن سريع", price: 150 },
    {
      id: "p8",
      name: "كابل ZOZA Micro USB",
      price: 70,
      oldPrice: 85,
      image: "/zoza-micro-usb.jpg",
    },
    {
      id: "p9",
      name: "شاحن Samsung 45W PD USB-C",
      price: 190,
      oldPrice: 250,
      image: "/samsung-45w.jpg",
    },
    {
      id: "p15",
      name: "كابل ZOZA D77V Micro USB",
      price: 45,
      oldPrice: 50,
    },
    {
      id: "p16",
      name: "كابل ANKER AK-2 Micro USB",
      price: 45,
      oldPrice: 60,
    },
    {
      id: "p17",
      name: "كابل X195 Type-C",
      price: 50,
    },
    {
      id: "p18",
      name: "كابل Number One N-29 Type-C",
      price: 110,
      oldPrice: 150,
      description: "6A - طول 200 سم",
    },
    {
      id: "p19",
      name: "شاحن STAR 888T Type-C",
      price: 130,
      oldPrice: 160,
      description: "3.1A - كابل 1.5 متر",
    },
    {
      id: "p20",
      name: "شاحن STAR 888A Micro USB",
      price: 130,
      oldPrice: 160,
      description: "3.1A - كابل 1.5 متر",
    },
    {
      id: "p21",
      name: "شاحن VIP Selected VS01 Micro USB",
      price: 65,
      oldPrice: 75,
    },
    {
      id: "p22",
      name: "شاحن T82",
      price: 65,
      oldPrice: 75,
      description: "2.1A",
    },
  ],

  "سماعات": [
    { id: "p10", name: "سماعة سلك", price: 70 },
    {
      id: "p23",
      name: "سماعة YISON CX330",
      price: 60,
      oldPrice: 75,
    },
    {
      id: "p24",
      name: "سماعة D21 Extra Bass",
      price: 45,
    },
  ],

  "باور بانك": [
    { id: "p11", name: "باور بانك", price: 450 },
  ],

  "كروت وباقات": [
    { id: "p12", name: "كارت شحن 10 جنيه", price: 10 },
    { id: "p13", name: "كارت شحن 25 جنيه", price: 25 },
    { id: "p14", name: "باقة نت (اسأل عن العروض)", price: 0 },
  ],
};
