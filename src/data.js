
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

export const SERVICES = [
  { id: "s1", name: "تغيير شاشة", price: 600, from: true },
  { id: "s2", name: "تغيير بطارية", price: 200, from: true },
  { id: "s3", name: "فلتة شحن", price: 100, from: true },
  { id: "s4", name: "فلتة باور", price: 75, from: true },
  { id: "s5", name: "سوكت شحن", price: 70, from: true },
  { id: "s6", name: "مايك", price: 45, from: true },
  { id: "s7", name: "غطاء خلفي (ضهر)", price: 100, from: true },
  { id: "s8", name: "صيانة نوكيا", price: 45, from: true },
];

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
    {
      id: "p7",
      name: "شاحن سريع",
      price: 150,
    },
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
    { id: "p10", name: "سماعة سلك", price: 70 },
    { id: "p11", name: "باور بانك", price: 450 },
  ],

  "كروت وباقات": [
    { id: "p12", name: "كارت شحن 10 جنيه", price: 10 },
    { id: "p13", name: "كارت شحن 25 جنيه", price: 25 },
    { id: "p14", name: "باقة نت (اسأل عن العروض)", price: 0 },
  ],
};
