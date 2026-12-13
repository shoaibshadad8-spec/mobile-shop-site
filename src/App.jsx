import { useEffect, useMemo, useState } from "react";
import {
  SHOP,
  SERVICES,
  OFFERS,
  NOKIA_BATTERIES,
  PRODUCTS,
} from "./data.js";

const money = (value) =>
  typeof value === "number" && value > 0
    ? `${value.toLocaleString("ar-EG")} ج`
    : "اسأل عن السعر";

const PAY = [
  { id: "cash", label: "كاش عند الاستلام من المحل" },
  ...(SHOP.vodafoneCash ? [{ id: "vf", label: "فودافون كاش" }] : []),
];

const normalizePhone = (value) =>
  value
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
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

const serviceIcon = (name) => {
  if (/شاشة/.test(name)) return "📱";
  if (/بطارية/.test(name)) return "🔋";
  if (/شحن|سوكت/.test(name)) return "🔌";
  if (/مايك/.test(name)) return "🎤";
  if (/سماعة/.test(name)) return "🎧";
  if (/باور/.test(name)) return "🔘";
  if (/غطاء|ضهر/.test(name)) return "🛡️";
  return "🛠️";
};

function PhoneBody({ children }) {
  return (
    <>
      <rect x="58" y="62" width="84" height="80" rx="12" fill="#25352f" />
      <rect x="58" y="62" width="84" height="80" rx="12" fill="none" stroke="#3f564e" strokeWidth="2" />
      <rect x="68" y="71" width="22" height="14" rx="3" fill="#8f9f9a" />
      <circle cx="120" cy="79" r="8" fill="#0e1613" stroke="#4b625a" strokeWidth="2" />
      <circle cx="120" cy="79" r="3" fill="#2b4a6b" />
      {children}
      {[[66, 134], [134, 134], [66, 94], [134, 94]].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.4" fill="#9aa9a4" />
      ))}
    </>
  );
}

function ScreenArt() {
  return (
    <svg viewBox="0 0 200 150" className="art" aria-hidden="true">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0ea5e9" />
          <stop offset=".55" stopColor="#6366f1" />
          <stop offset="1" stopColor="#f97316" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#23393c" />
          <stop offset="1" stopColor="#0f1c1f" />
        </linearGradient>
      </defs>

      {/* موبايل بشاشة شغالة */}
      <rect x="12" y="16" width="64" height="112" rx="10" fill="#0e1613" />
      <rect x="15" y="19" width="58" height="106" rx="8" fill="url(#wall)" />
      <circle cx="44" cy="25" r="2.6" fill="#0e1613" />
      <text x="44" y="64" textAnchor="middle" fontSize="16" fontWeight="700" fill="#fff">9:30</text>

      {/* الشاشة المفكوكة والفلاتة */}
      <g className="float">
        <rect x="88" y="10" width="60" height="106" rx="9" fill="#0e1613" />
        <rect x="91" y="13" width="54" height="100" rx="7" fill="url(#glass)" />
        <polygon points="91,13 118,13 91,68" fill="#fff" opacity=".08" />
        <circle cx="118" cy="19" r="2.4" fill="#000" />
        <rect x="104" y="113" width="28" height="12" fill="#d9822b" />
        <rect x="101" y="125" width="34" height="15" rx="2" fill="#e8963a" />
        <rect x="107" y="128" width="9" height="9" rx="1.5" fill="#1a1a1a" />
        <rect x="120" y="128" width="9" height="9" rx="1.5" fill="#b8863b" />
      </g>

      {/* عدة الفك */}
      {[160, 169, 178].map((x) => (
        <g key={x}>
          <rect x={x} y="16" width="3" height="34" rx="1.5" fill="#aab6b2" />
          <rect x={x - 2} y="48" width="7" height="22" rx="3" fill="#2d3f3a" />
        </g>
      ))}
      <polygon points="160,98 182,98 171,122" fill="#3b82f6" />
      <circle cx="171" cy="84" r="6" fill="none" stroke="#9aa9a4" strokeWidth="2" />
    </svg>
  );
}

function BatteryArt() {
  return (
    <svg viewBox="0 0 200 150" className="art" aria-hidden="true">
      <defs>
        <linearGradient id="batGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4ade80" />
          <stop offset="1" stopColor="#15803d" />
        </linearGradient>
      </defs>
      <PhoneBody>
        <rect x="68" y="96" width="64" height="34" rx="4" fill="none" stroke="#566d65" strokeWidth="2" strokeDasharray="5 4" />
      </PhoneBody>
      <g className="float">
        <rect x="62" y="8" width="76" height="40" rx="7" fill="url(#batGrad)" />
        <rect x="138" y="21" width="7" height="14" rx="2" fill="#15803d" />
        <polygon points="104,14 90,30 99,30 95,44 111,26 102,26" fill="#fff" />
      </g>
      <path d="M100 52 v8 m-4 -3 l4 4 l4 -4" stroke="#0f5c4d" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {[160, 169].map((x) => (
        <g key={x}>
          <rect x={x} y="40" width="3" height="30" rx="1.5" fill="#aab6b2" />
          <rect x={x - 2} y="68" width="7" height="22" rx="3" fill="#2d3f3a" />
        </g>
      ))}
    </svg>
  );
}

function Control({ item, qty, onChange }) {
  if (!qty) {
    return (
      <button
        className="add"
        aria-label={`إضافة ${item.name}`}
        onClick={() => onChange(item.id, 1)}
      >
        +
      </button>
    );
  }
  return (
    <div className="qty">
      <button aria-label="نقص" onClick={() => onChange(item.id, -1)}>
        −
      </button>
      <span>{qty}</span>
      <button aria-label="زيادة" onClick={() => onChange(item.id, 1)}>
        +
      </button>
    </div>
  );
}

function Info({ item }) {
  return (
    <div className="item-info">
      <span className="name">{item.name}</span>
      {item.description && <span className="desc">{item.description}</span>}
      {item.gift && <span className="gift">🎁 {item.gift}</span>}
      <span className="price">
        {item.from && "من "}
        {money(item.price)}
        {item.oldPrice > 0 && <span className="old">{money(item.oldPrice)}</span>}
      </span>
    </div>
  );
}

function ItemList({ items, cart, onChange }) {
  return (
    <ul className="list">
      {items.map((item) => (
        <li className="item" key={item.id}>
          <span className="ico" aria-hidden="true">{serviceIcon(item.name)}</span>
          <Info item={item} />
          <Control item={item} qty={cart[item.id]} onChange={onChange} />
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  const [cart, setCart] = useState({});
  const [tab, setTab] = useState(Object.keys(PRODUCTS)[0]);
  const [open, setOpen] = useState(false);
  const [touched, setTouched] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    model: "",
    pay: "cash",
    note: "",
  });

  useEffect(() => {
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
    document.title = `${SHOP.name} | ${SHOP.tagline}`;
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const all = useMemo(
    () =>
      [
        ...SERVICES,
        ...OFFERS,
        ...NOKIA_BATTERIES,
        ...Object.values(PRODUCTS).flat(),
      ].reduce((result, item) => {
        result[item.id] = item;
        return result;
      }, {}),
    []
  );

  const lines = Object.entries(cart)
    .filter(([id, quantity]) => all[id] && quantity > 0)
    .map(([id, quantity]) => ({ ...all[id], q: quantity }));

  const count = lines.reduce((sum, item) => sum + item.q, 0);
  const total = lines.reduce((sum, item) => sum + (item.price || 0) * item.q, 0);
  const hasFrom = lines.some((item) => item.from);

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
    const value = event.target.value;
    setForm((current) => ({ ...current, [key]: value }));
  };

  const phone = normalizePhone(form.phone);
  const nameOk = form.name.trim().length > 1;
  const phoneOk = /^01[0125]\d{8}$/.test(phone);
  const valid = nameOk && phoneOk && lines.length > 0;

  const send = () => {
    setTouched(true);
    if (!valid) return;

    const rows = lines.map(
      (item) =>
        `• ${item.name}${item.q > 1 ? ` ×${item.q}` : ""}${
          item.price
            ? ` (${item.from ? "من " : ""}${money(item.price * item.q)})`
            : ""
        }`
    );

    const payLabel = PAY.find((p) => p.id === form.pay)?.label || "";

    const message = [
      `السلام عليكم، أنا ${form.name.trim()}`,
      "عايز أطلب:",
      ...rows,
      form.model.trim() && `موديل الجهاز: ${form.model.trim()}`,
      form.note.trim() && `ملاحظات: ${form.note.trim()}`,
      `طريقة الدفع: ${payLabel}`,
      total > 0 &&
        `الإجمالي${hasFrom ? " (تقريبي، بعد الفحص)" : ""}: ${money(total)}`,
      `رقم موبايلي: ${phone}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener"
    );
  };

  const openOrder = () => {
    setTouched(false);
    setOpen(true);
  };

  return (
    <>
      <header className="top">
        <strong>{SHOP.name}</strong>
        <a className="btn small" href={`tel:${SHOP.phone}`}>
          📞 اتصل
        </a>
      </header>

      <nav className="quick" aria-label="أقسام الموقع">
        <a href="#offers">🔥 العروض</a>
        <a href="#services">🛠️ الصيانة</a>
        <a href="#nokia">🔋 نوكيا</a>
        <a href="#products">🛒 المنتجات</a>
        <a href="#visit">📍 المحل</a>
      </nav>

      <main>
        {SHOP.signImage && (
          <img className="sign" src={SHOP.signImage} alt={SHOP.name} />
        )}

        {SHOP.shopPhoto && (
          <figure className="cover">
            <img src={SHOP.shopPhoto} alt={`محل ${SHOP.name}`} />
            <figcaption>
              <strong>{SHOP.name}</strong>
              <span>📍 {SHOP.village}</span>
            </figcaption>
          </figure>
        )}

        <section className="hero">
          <div className="hero-text">
            <p className="kicker">{SHOP.village}</p>
            <h1>
              {SHOP.tagline} <span className="two">في دقايق</span>
            </h1>
            <p className="lead">
              صيانة وإكسسوارات وكروت شحن بأسعار واضحة. اختار اللي محتاجه وابعت
              طلبك على واتساب.
            </p>
            <div className="row">
              <a className="btn" href="#offers">
                شوف العروض
              </a>
              <a
                className="btn ghost"
                href={`https://wa.me/${SHOP.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                واتساب
              </a>
            </div>
          </div>
        </section>

        <ul className="trust">
          <li><span>⚡</span>صيانة فورية</li>
          <li><span>💰</span>أسعار واضحة</li>
          <li><span>🎁</span>هدايا مع العروض</li>
        </ul>

        <div className="offer">
          <span>🎁</span>
          <div>
            <b>عروض على الشاشات والبطاريات</b>
            <p>أسعار الشاشات شاملة التركيب والصيانة</p>
          </div>
        </div>

        <section className="sec" id="offers">
          <div className="section-heading">
            <span className="section-icon">🔥</span>
            <h2>العروض</h2>
          </div>
          <p className="hint">اضغط + لإضافة العرض لطلبك.</p>
          <ul className="product-grid">
            {OFFERS.map((item) => (
              <li className={`product-card${cart[item.id] ? " in" : ""}`} key={item.id}>
                <div className="product-image art-wrap">
                  {item.oldPrice > item.price && (
                    <span className="badge">
                      وفّر {(item.oldPrice - item.price).toLocaleString("ar-EG")} ج
                    </span>
                  )}
                  {item.image ? (
                    <img className="real" src={item.image} alt={item.name} loading="lazy" />
                  ) : /شاشة/.test(item.name) ? (
                    <ScreenArt />
                  ) : (
                    <BatteryArt />
                  )}
                </div>
                <Info item={item} />
                <Control item={item} qty={cart[item.id]} onChange={change} />
              </li>
            ))}
          </ul>
        </section>

        <section className="sec" id="services">
          <div className="section-heading">
            <span className="section-icon">🛠️</span>
            <h2>خدمات الصيانة</h2>
          </div>
          <p className="hint">
            الأسعار المكتوب جنبها "من" هي ابتداءً من، والسعر النهائي بعد الفحص.
          </p>
          <ItemList items={SERVICES} cart={cart} onChange={change} />
        </section>

        <section className="sec" id="nokia">
          <div className="section-heading">
            <span className="section-icon">🔋</span>
            <h2>بطاريات نوكيا</h2>
          </div>
          <ItemList items={NOKIA_BATTERIES} cart={cart} onChange={change} />
        </section>

        <section className="sec" id="products">
          <div className="section-heading">
            <span className="section-icon">🛒</span>
            <h2>المنتجات والإكسسوارات</h2>
          </div>

          <div className="tabs" role="tablist">
            {Object.keys(PRODUCTS).map((category) => (
              <button
                key={category}
                role="tab"
                aria-selected={tab === category}
                className={tab === category ? "on" : ""}
                onClick={() => setTab(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <ul className="product-grid">
            {PRODUCTS[tab].map((item) => (
              <li className={`product-card${cart[item.id] ? " in" : ""}`} key={item.id}>
                <div className="product-image">
                  {item.image ? (
                    <img src={item.image} alt={item.name} loading="lazy" />
                  ) : (
                    <span>{productIcon(item.name)}</span>
                  )}
                </div>
                <Info item={item} />
                <Control item={item} qty={cart[item.id]} onChange={change} />
              </li>
            ))}
          </ul>
        </section>

        <section className="sec">
          <div className="section-heading">
            <span className="section-icon">📋</span>
            <h2>إزاي تطلب؟</h2>
          </div>
          <ol className="steps">
            <li>اختار الخدمة أو المنتج واضغط +</li>
            <li>اضغط على شريط "اطلب الآن" واكتب اسمك ورقمك</li>
            <li>هيفتح لك واتساب بالطلب جاهز، ابعته وهنكلمك</li>
          </ol>
        </section>

        <section className="visit" id="visit">
          <h2>زورنا في المحل</h2>
          <p>📍 {SHOP.address}</p>
          <p className="hours">🕘 {SHOP.hours}</p>
          <div className="row">
            <a
              className="btn"
              href={SHOP.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              📍 الموقع على الخريطة
            </a>
            <a className="btn ghost dark" href={`tel:${SHOP.phone}`}>
              📞 {SHOP.phone}
            </a>
          </div>
          <a
            className="whatsapp-link"
            href={`https://wa.me/${SHOP.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            💬 كلمنا على واتساب
          </a>
        </section>

        <footer>
          © {new Date().getFullYear()} {SHOP.name} – {SHOP.village}
        </footer>
      </main>

      {count === 0 && !open && (
        <a
          className="fab"
          href={`https://wa.me/${SHOP.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="كلمنا على واتساب"
        >
          💬
        </a>
      )}

      {count > 0 && !open && (
        <button className="cartbar" onClick={openOrder}>
          <span>🛒 اطلب الآن ({count.toLocaleString("ar-EG")})</span>
          <span>{total > 0 ? money(total) : ""}</span>
        </button>
      )}

      {open && (
        <div className="overlay" onClick={() => setOpen(false)}>
          <div
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-label="تأكيد الطلب"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sheet-head">
              <h2>طلبك</h2>
              <button className="x" aria-label="إغلاق" onClick={() => setOpen(false)}>
                ✕
              </button>
            </div>

            {lines.length === 0 ? (
              <p className="empty-order">لسه مختارتش حاجة. ارجع واضغط + على اللي محتاجه.</p>
            ) : (
              <ul className="mini">
                {lines.map((item) => (
                  <li key={item.id}>
                    <div className="item-info">
                      <span className="name">{item.name}</span>
                      <span className="price">
                        {item.from && "من "}
                        {money(item.price * item.q)}
                      </span>
                    </div>
                    <Control item={item} qty={item.q} onChange={change} />
                  </li>
                ))}
              </ul>
            )}

            {total > 0 && (
              <p className="total">
                الإجمالي{hasFrom ? " (تقريبي)" : ""}: {money(total)}
              </p>
            )}

            <label>
              الاسم
              <input
                value={form.name}
                onChange={updateForm("name")}
                autoComplete="name"
                placeholder="اسمك"
              />
              {touched && !nameOk && <small className="err">اكتب اسمك</small>}
            </label>

            <label>
              رقم الموبايل
              <input
                value={form.phone}
                onChange={updateForm("phone")}
                inputMode="tel"
                autoComplete="tel"
                placeholder="01xxxxxxxxx"
              />
              {touched && !phoneOk && (
                <small className="err">اكتب رقم موبايل مصري صحيح (11 رقم)</small>
              )}
            </label>

            <label>
              موديل الجهاز (اختياري)
              <input
                value={form.model}
                onChange={updateForm("model")}
                placeholder="مثال: سامسونج A12"
              />
            </label>

            <fieldset>
              <legend>طريقة الدفع</legend>
              {PAY.map((p) => (
                <label className="radio" key={p.id}>
                  <input
                    type="radio"
                    name="pay"
                    checked={form.pay === p.id}
                    onChange={() => setForm((c) => ({ ...c, pay: p.id }))}
                  />
                  {p.label}
                </label>
              ))}
              {form.pay === "vf" && (
                <small>حوّل على رقم فودافون كاش: {SHOP.vodafoneCash}</small>
              )}
            </fieldset>

            <label>
              ملاحظات (اختياري)
              <textarea
                rows={3}
                value={form.note}
                onChange={updateForm("note")}
                placeholder="أي تفاصيل تانية"
              />
            </label>

            {touched && lines.length === 0 && (
              <small className="err">اختار خدمة أو منتج الأول</small>
            )}

            <button className="btn wa" onClick={send}>
              إرسال الطلب على واتساب
            </button>
          </div>
        </div>
      )}
    </>
  );
}
