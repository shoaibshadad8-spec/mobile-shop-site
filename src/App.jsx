
import { useMemo, useState } from "react";
import { SHOP, SERVICES, PRODUCTS } from "./data.js";

const money = (n) =>
  n ? `${n.toLocaleString("ar-EG")} ج` : "اسأل عن السعر";

const PAY = [
  { id: "cash", label: "كاش عند الاستلام من المحل" },
  ...(SHOP.vodafoneCash
    ? [{ id: "vf", label: "فودافون كاش" }]
    : []),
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
    .filter(([id, q]) => all[id] && q > 0)
    .map(([id, q]) => ({ ...all[id], q }));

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

  const updateForm = (key) => (e) => {
    setForm((current) => ({
      ...current,
      [key]: e.target.value,
    }));
  };

  const phone = normalizePhone(form.phone);
  const valid =
    form.name.trim().length > 1 &&
    /^01[0125]\d{8}$/.test(phone);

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
      total && `الإجمالي التقريبي: ${money(total)}`,
      `طريقة الدفع: ${
        PAY.find((p) => p.id === form.pay)?.label || PAY[0].label
      }`,
      form.pay === "vf" && `رقم فودافون كاش: ${SHOP.vodafoneCash}`,
      form.note && `ملاحظات: ${form.note}`,
      `رقمي: ${phone}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      <header className="top">
        <strong>{SHOP.name}</strong>
        <a className="btn small" href={`tel:${SHOP.phone}`}>
          اتصل بنا
        </a>
      </header>

      <main>
        <img
          className="sign pic"
          src={SHOP.signImage}
          alt={`يافطة ${SHOP.name}`}
        />

        <section className="hero">
          <div className="hero-text">
            <p className="kicker">
              {SHOP.tagline} في {SHOP.village}
            </p>

            <h1>
              جهازك جاهز في <span className="two">ساعتين</span>
            </h1>

            <p className="lead">
              سيب موبايلك العصر، وتاخده مصلّح بالليل.
              سعر واضح قبل ما نبدأ.
            </p>

            <div className="row">
              <button className="btn" onClick={() => setOpen(true)}>
                اطلب دلوقتي
              </button>

              <a className="btn ghost" href="#prices">
                شوف الأسعار
              </a>
            </div>
          </div>
        </section>

        <figure className="shop-wrap">
          <img
            className="shop pic"
            src={SHOP.shopPhoto}
            alt="صورة حقيقية للمحل من الداخل"
            loading="lazy"
          />
          <figcaption>مستنيين زيارتك في كينج فون</figcaption>
        </figure>

        <aside className="offer">
          <span>🎁</span>
          <div>
            <b>عرض الشاشات</b>
            <p>خصم 50 جنيه على أي شاشة + سكرينة مركّبة معاها.</p>
          </div>
        </aside>

        <section id="prices" className="sec">
          <div className="section-heading">
            <span className="section-icon">🔧</span>
            <h2>أسعار الصيانة</h2>
          </div>

          <p className="hint">
            الأسعار تبدأ من الرقم المكتوب، والسعر النهائي حسب موديل الجهاز.
            اختار الخدمة لإضافتها لطلبك.
          </p>

          <ul className="list">
            {SERVICES.map((service) => (
              <Item
                key={service.id}
                item={service}
                q={cart[service.id] || 0}
                change={change}
                from
              />
            ))}
          </ul>

          <p className="hint after-list">
            عندك عطل تاني؟ ابعت لنا موديل الجهاز والعطل ونفحصه ونقولك السعر.
          </p>
        </section>

        <section className="sec">
          <div className="section-heading">
            <span className="section-icon">🛍️</span>
            <h2>منتجاتنا</h2>
          </div>

          <p className="hint">
            اختار القسم وشوف المنتجات المتاحة عندنا.
          </p>

          <div className="tabs" role="tablist" aria-label="أقسام المنتجات">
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
            {PRODUCTS[tab].map((product) => (
              <Item
                key={product.id}
                item={product}
                q={cart[product.id] || 0}
                change={change}
                product
              />
            ))}
          </ul>
        </section>

        <section className="sec">
          <div className="section-heading">
            <span className="section-icon">📋</span>
            <h2>إزاي تطلب؟</h2>
          </div>

          <ol className="steps">
            <li>
              <b>اختار</b>
              <span>الخدمة أو المنتج واكتب موديل جهازك.</span>
            </li>
            <li>
              <b>ابعت</b>
              <span>الطلب على واتساب بضغطة زرار.</span>
            </li>
            <li>
              <b>تعالى المحل</b>
              <span>هتلاقي طلبك جاهز. الدفع كاش أو فودافون كاش.</span>
            </li>
          </ol>
        </section>

        <section className="sec visit">
          <div className="section-heading">
            <span className="section-icon">📍</span>
            <h2>زورنا في المحل</h2>
          </div>

          <p>{SHOP.address}</p>
          <p className="hours">🕒 {SHOP.hours}</p>

          <div className="row">
            {SHOP.mapsUrl && (
              <a
                className="btn ghost dark"
                href={SHOP.mapsUrl}
                target="_blank"
                rel="noreferrer"
              >
                افتح الخريطة
              </a>
            )}

            <a className="btn ghost dark" href={`tel:${SHOP.phone}`}>
              {SHOP.phone}
            </a>
          </div>

          <a
            className="whatsapp-link"
            href={`https://wa.me/${SHOP.whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            تواصل معنا على واتساب
          </a>
        </section>
      </main>

      <footer>
        © {new Date().getFullYear()} {SHOP.name}
      </footer>

      {count > 0 && !open && (
        <button
          className="cartbar"
          onClick={() => setOpen(true)}
          aria-label="فتح الطلب"
        >
          <span>طلبك ({count})</span>
          <span>{total ? `${money(total)} تقريباً` : "أكمل الطلب"}</span>
        </button>
      )}

      {open && (
        <div
          className="overlay"
          onClick={() => setOpen(false)}
        >
          <form
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-label="إتمام الطلب"
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <div className="sheet-head">
              <div>
                <h2>إتمام الطلب</h2>
                <p className="hint">راجع طلبك واكتب بيانات التواصل.</p>
              </div>

              <button
                type="button"
                className="x"
                onClick={() => setOpen(false)}
                aria-label="إغلاق"
              >
                ✕
              </button>
            </div>

            {lines.length === 0 ? (
              <p className="empty-order">
                لسه ما اخترتش حاجة. تقدر تكتب طلبك في الملاحظات.
              </p>
            ) : (
              <ul className="mini">
                {lines.map((item) => (
                  <li key={item.id}>
                    <span>{item.name}</span>

                    <span className="qty">
                      <button
                        type="button"
                        onClick={() => change(item.id, -1)}
                        aria-label="تقليل الكمية"
                      >
                        −
                      </button>
                      {item.q}
                      <button
                        type="button"
                        onClick={() => change(item.id, 1)}
                        aria-label="زيادة الكمية"
                      >
                        +
                      </button>
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {total > 0 && (
              <p className="total">
                الإجمالي التقريبي: {money(total)}
              </p>
            )}

            <label>
              اسمك
              <input
                value={form.name}
                onChange={updateForm("name")}
                autoComplete="name"
                required
              />
            </label>

            <label>
              رقم موبايلك
              <input
                value={form.phone}
                onChange={updateForm("phone")}
                inputMode="tel"
                placeholder="011xxxxxxxx"
                autoComplete="tel"
                required
              />
            </label>

            {form.phone && !valid && (
              <small className="err">
                اكتب رقم موبايل مصري صحيح مكوّن من 11 رقم.
              </small>
            )}

            <label>
              موديل جهازك
              <input
                value={form.model}
                onChange={updateForm("model")}
                placeholder="مثال: أوبو رينو"
              />
            </label>

            <fieldset>
              <legend>طريقة الدفع</legend>

              {PAY.map((method) => (
                <label key={method.id} className="radio">
                  <input
                    type="radio"
                    name="pay"
                    checked={form.pay === method.id}
                    onChange={() =>
                      setForm((current) => ({
                        ...current,
                        pay: method.id,
                      }))
                    }
                  />
                  {method.label}
                </label>
              ))}

              {form.pay === "vf" && (
                <small>
                  رقم فودافون كاش: {SHOP.vodafoneCash}
                </small>
              )}
            </fieldset>

            <label>
              ملاحظات إضافية
              <textarea
                rows="3"
                value={form.note}
                onChange={updateForm("note")}
                placeholder="اكتب العطل أو أي تفاصيل إضافية..."
              />
            </label>

            <button className="btn wa" type="submit" disabled={!valid}>
              ابعت الطلب على واتساب
            </button>
          </form>
        </div>
      )}
    </>
  );
}

function Item({ item, q, change, from, product }) {
  return (
    <li className={product ? "item product-card" : "item"}>
      {product && (
        <div className="product-image">
          {item.image ? (
            <img src={item.image} alt={item.name} loading="lazy" />
          ) : (
            <span aria-hidden="true">{productIcon(item.name)}</span>
          )}
        </div>
      )}

      <div className="item-info">
        <span className="name">{item.name}</span>
        <span className="price">
          {item.price
            ? `${from ? "من " : ""}${money(item.price)}`
            : money(0)}
        </span>
      </div>

      {q > 0 ? (
        <span className="qty">
          <button
            type="button"
            onClick={() => change(item.id, -1)}
            aria-label="تقليل الكمية"
          >
            −
          </button>
          {q}
          <button
            type="button"
            onClick={() => change(item.id, 1)}
            aria-label="زيادة الكمية"
          >
            +
          </button>
        </span>
      ) : (
        <button
          type="button"
          className="add"
          onClick={() => change(item.id, 1)}
          aria-label={`أضف ${item.name}`}
        >
          +
        </button>
      )}
    </li>
  );
}
