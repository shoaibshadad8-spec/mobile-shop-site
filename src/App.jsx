import { useMemo, useState } from "react";
import { SHOP, SERVICES, PRODUCTS } from "./data.js";

const SIGN_IMAGE = "/sigo.jpg";
const SHOP_IMAGE = "/shop.jpeg";

const money = (value) =>
  value ? `${value.toLocaleString("ar-EG")} ج` : "اسأل عن السعر";

const PAY = [
  { id: "cash", label: "كاش عند الاستلام من المحل" },
  ...(SHOP.vodafoneCash ? [{ id: "vf", label: "فودافون كاش" }] : []),
];

const normalizePhone = (value) =>
  value
    .replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))
    .replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    .replace(/\s|-/g, "");

const productIcon = (name) => {
  if (/جراب/.test(name)) return "📱";
  if (/سكرينة|شاشة/.test(name)) return "🛡️";
  if (/شاحن|كابل/.test(name)) return "🔌";
  if (/سماعة/.test(name)) return "🎧";
  if (/باور/.test(name)) return "🔋";
  if (/كارت|باقة/.test(name)) return "🎫";
  return "📦";
};

export default function App() {
  const [cart, setCart] = useState({});
  const [tab, setTab] = useState(Object.keys(PRODUCTS)[0]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    model: "",
    pay: "cash",
    note: "",
  });

  const all = useMemo(
    () =>
      [...SERVICES, ...Object.values(PRODUCTS).flat()].reduce(
        (result, item) => {
          result[item.id] = item;
          return result;
        },
        {}
      ),
    []
  );

  const lines = Object.entries(cart)
    .filter(([id, quantity]) => all[id] && quantity > 0)
    .map(([id, quantity]) => ({ ...all[id], q: quantity }));

  const count = lines.reduce((sum, item) => sum + item.q, 0);
  const total = lines.reduce(
    (sum, item) => sum + (item.price || 0) * item.q,
    0
  );

  const change = (id, amount) => {
    setCart((current) => {
      const quantity = (current[id] || 0) + amount;
      const next = { ...current };
      if (quantity > 0) next[id] = quantity;
      else delete next[id];
      return next;
    });
  };

  const updateForm = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
  };

  const phone = normalizePhone(form.phone);
  const valid = form.name.trim().length > 1 && /^01[0125]\d{8}$/.test(phone);

  const send = () => {
    if (!valid) return;

    const rows = lines.map(
      (item) =>
        `• ${item.name}${item.q > 1 ? ` ×${item.q}` : ""}${
          item.price ? ` (${money(item.price * item.q)})` : ""
        }`
    );

    const message = [
      `السلام عليكم، أنا ${form.name.trim()}`,
      "عايز أطلب:",
      ...(rows.length ? rows : ["• طلب جديد"]),
      form.model && `موديل الجهاز: ${form.model}`,
