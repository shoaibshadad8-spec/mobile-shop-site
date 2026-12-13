// ✏️ عدّل البيانات دي بس، والموقع كله يتغير تلقائي.
export const SHOP = {
name: "كينج فون – شعيب",
  tagline: "صيانة موبايلات فورية",
  village: "بدوينة الغيط",
  whatsapp: "201157251575",          // بصيغة دولية بدون + (مصر: 20 + الرقم بدون صفر)
  phone: "01157251575",
  vodafoneCash: "01157251575",       // اتركه فاضي "" لو مش هتستقبل فودافون كاش
  hours: "كل يوم من 9 صباحاً إلى 12 مساءً",
  address: "بين كوبري مخلوف ومدرسة حوض قرين الابتدائية، على الطريق الرئيسي",
  mapsUrl: "https://maps.app.goo.gl/jzhdACHLiubGPZSDA",// لينك المحل على خرائط جوجل
  photo: "/owner.jpg",               // ضع صورتك في public/owner.jpg
  shopPhoto: "/shop.jpg",
};

export const SERVICES = [
  { id: "s1", name: "تغيير شاشة", price: 600, from: true },
  { id: "s2", name: "تغيير بطارية", price: 150, from: true },
  { id: "s3", name: "فلتة شحن", price: 100, from: true },
  { id: "s4", name: "فلتة باور", price: 100, from: true },
  { id: "s5", name: "سوكت شحن", price: 80, from: true },
  { id: "s6", name: "مايك", price: 80, from: true },
  { id: "s7", name: "غطاء خلفي (ضهر)", price: 100, from: true },
  { id: "s8", name: "صيانة نوكيا", price: 50, from: true },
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
    { id: "p7", name: "شاحن سريع", price: 150 },
    { id: "p8", name: "كابل شحن", price: 60 },
    { id: "p9", name: "سماعة سلك", price: 70 },
    { id: "p10", name: "باور بانك", price: 450 },
  ],
  "كروت وباقات": [
    { id: "p11", name: "كارت شحن 10 جنيه", price: 10 },
    { id: "p12", name: "كارت شحن 25 جنيه", price: 25 },
    { id: "p13", name: "باقة نت (اسأل عن العروض)", price: 0 },
  ],
};
