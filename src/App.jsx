import { useMemo, useState } from "react";
import { SHOP, SERVICES, PRODUCTS } from "./data.js";

const SIGN_IMG = "/sigo.jpg";
const SHOP_IMG = "/shop.jpeg";

const money = (n) => (n ? `${n.toLocaleString("ar-EG")} ج` : "اسأل عن السعر");
const PAY = [
  { id: "cash", label: "كاش عند الاستلام من المحل" },
  ...(SHOP.vodafoneCash ? [{ id: "vf", label: "فودافون كاش" }] : []),
];

export default function App() {
  const [cart, setCart] = useState({});
  const [tab, setTab] = useState(Object.keys(PRODUCTS)[0]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", model: "", pay: "cash", note: "" });

  const all = useMemo(
    () => [...SERVICES, ...Object.values(PRODUCTS).flat()].reduce((m, i) => ((m[i.id] = i), m), {}),
    []
  );
  const lines = Object.entries(cart).map(([id, q]) => ({ ...all[id], q }));
  const count = lines.reduce((s, l) => s + l.q, 0);
  const total = lines.reduce((s, l) => s + l.price * l.q, 0);
  const change = (id, d) =>
    setCart((c) => {
      const q = (c[id] || 0) + d;
      const n = { ...c };
      q > 0 ? (n[id] = q) : delete n[id];
      return n;
    });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const valid = form.name.trim().length > 1 && /^0?1\d{9}$/.test(form.phone.replace(/\s/g, ""));

  const send = () => {
    const rows = lines.map((l) => `• ${l.name}${l.q > 1 ? ` ×${l.q}` : ""}${l.price ? ` (${l.price * l.q} ج)` : ""}`);
    const msg = [
      `السلام عليكم، أنا ${form.name}`,
      "عايز:",
      ...(rows.length ? rows : ["• (هكتب طلبي تحت)"]),
      form.model && `موديل الجهاز: ${form.model}`,
      total && `الإجمالي التقريبي: ${total} ج`,
      `الدفع: ${PAY.find((p) => p.id === form.pay).label}`,
      form.note && `ملاحظات: ${form.note}`,
      `رقمي: ${form.phone}`,
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <>
      <header className="top">
        <strong>{SHOP.name}</strong>
        <a className="btn small" href={`tel:${SHOP.phone}`}>اتصل بنا</a>
      </header>

      <main>
        <img className="pic" src={SIGN_IMG} alt={`يافطة ${SHOP.name}`} />
        <section className="hero">
          <div className="hero-text">
            <p className="kicker">{SHOP.tagline} في {SHOP.village}</p>
            <h1>جهازك جاهز في <span className="two">ساعتين</span></h1>
            <p className="lead">سيب موبايلك العصر، وتاخده مصلّح بالليل. سعر واضح قبل ما نبدأ.</p>
            <div className="row">
              <button className="btn" onClick={() => setOpen(true)}>اطلب دلوقتي</button>
              <a className="btn ghost" href="#prices">شوف الأسعار</a>
            </div>
          </div>
          <Owner />
        </section>

        <img className="pic" src={SHOP_IMG} alt="المحل من الداخل" loading="lazy" />

        <aside className="offer">
          <b>عرض الشاشات:</b> خصم 50 جنيه على أي شاشة + سكرينة مركّبة معاها.
        </aside>

        <section id="prices" className="sec">
          <h2>أسعار الصيانة</h2>
          <p className="hint">الأسعار تبدأ من الرقم المكتوب، والسعر النهائي حسب موديل الجهاز. دوس + لإضافة الخدمة لطلبك.</p>
          <ul className="list">
            {SERVICES.map((s) => (
              <Item key={s.id} item={s} q={cart[s.id] || 0} change={change} from />
            ))}
          </ul>
          <p className="hint">عطل تاني؟ ابعت لنا الموديل والعطل، ونفحص ونقولك.</p>
        </section>

        <section className="sec">
          <h2>المنتجات</h2>
          <div className="tabs" role="tablist">
            {Object.keys(PRODUCTS).map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>
                {t}
              </button>
            ))}
          </div>
          <ul className="list">
            {PRODUCTS[tab].map((p) => (
              <Item key={p.id} item={p} q={cart[p.id] || 0} change={change} />
            ))}
          </ul>
        </section>

        <section className="sec">
          <h2>إزاي تطلب؟</h2>
          <ol className="steps">
            <li><b>اختار</b> الخدمة أو المنتج واكتب موديل جهازك.</li>
            <li><b>ابعت</b> الطلب على واتساب بضغطة زرار.</li>
            <li><b>تعالى المحل</b> وهتلاقي طلبك جاهز. ادفع كاش أو فودافون كاش.</li>
          </ol>
        </section>

        <section className="sec visit">
          <div>
            <h2>زورنا في المحل</h2>
            <p>{SHOP.address}</p>
            <p>{SHOP.hours}</p>
            <div className="row">
              {SHOP.mapsUrl && <a className="btn ghost dark" href={SHOP.mapsUrl} target="_blank" rel="noreferrer">افتح الخريطة</a>}
              <a className="btn ghost dark" href={`tel:${SHOP.phone}`}>{SHOP.phone}</a>
            </div>
          </div>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {SHOP.name}</footer>

      {count > 0 && !open && (
        <button className="cartbar" onClick={() => setOpen(true)}>
          <span>طلبك ({count})</span>
          <span>{total ? `${total.toLocaleString("ar-EG")} ج تقريباً` : "أكمل الطلب"}</span>
        </button>
      )}

      {open && (
        <div className="overlay" onClick={() => setOpen(false)}>
          <form className="sheet" role="dialog" aria-label="إتمام الطلب" onClick={(e) => e.stopPropagation()} onSubmit={(e) => (e.preventDefault(), valid && send())}>
            <div className="sheet-head">
              <h2>إتمام الطلب</h2>
              <button type="button" className="x" onClick={() => setOpen(false)} aria-label="إغلاق">✕</button>
            </div>
            {lines.length === 0 ? (
              <p className="hint">لسه ما اخترتش حاجة. اقفل وادوس + على اللي عايزه، أو اكتب طلبك في الملاحظات.</p>
            ) : (
              <ul className="mini">
                {lines.map((l) => (
                  <li key={l.id}>
                    <span>{l.name}</span>
                    <span className="qty">
                      <button type="button" onClick={() => change(l.id, -1)} aria-label="نقص">−</button>
                      {l.q}
                      <button type="button" onClick={() => change(l.id, 1)} aria-label="زود">+</button>
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {total > 0 && <p className="total">الإجمالي التقريبي: {total.toLocaleString("ar-EG")} ج</p>}

            <label>اسمك<input value={form.name} onChange={set("name")} autoComplete="name" required /></label>
            <label>رقم موبايلك<input value={form.phone} onChange={set("phone")} inputMode="tel" placeholder="01xxxxxxxxx" autoComplete="tel" required /></label>
            {!valid && form.phone && <small className="err">اكتب رقم موبايل صحيح من 11 رقم.</small>}
            <label>موديل جهازك<input value={form.model} onChange={set("model")} placeholder="مثال: أوبو رينو 15" /></label>
            <fieldset>
              <legend>طريقة الدفع</legend>
              {PAY.map((p) => (
                <label key={p.id} className="radio">
                  <input type="radio" name="pay" checked={form.pay === p.id} onChange={() => setForm({ ...form, pay: p.id })} />
                  {p.label}
                </label>
              ))}
              {form.pay === "vf" && <small>حوّل على {SHOP.vodafoneCash} وابعت صورة التحويل في الواتساب.</small>}
            </fieldset>
            <label>ملاحظات<textarea rows="2" value={form.note} onChange={set("note")} placeholder="اكتب العطل أو أي تفاصيل" /></label>
            <button className="btn wa" disabled={!valid}>ابعت الطلب على واتساب</button>
          </form>
        </div>
      )}
    </>
  );
}

function Item({ item, q, change, from }) {
  return (
    <li className="item">
      <div>
        <span className="name">{item.name}</span>
        <span className="price">{item.price ? (from ? "من " : "") + money(item.price) : money(0)}</span>
      </div>
      {q > 0 ? (
        <span className="qty">
          <button onClick={() => change(item.id, -1)} aria-label="نقص">−</button>
          {q}
          <button onClick={() => change(item.id, 1)} aria-label="زود">+</button>
        </span>
      ) : (
        <button className="add" onClick={() => change(item.id, 1)} aria-label={`أضف ${item.name}`}>+</button>
      )}
    </li>
  );
}

function Owner() {
  const [bad, setBad] = useState(false);
  return bad ? (
    <div className="owner fallback" aria-hidden>{SHOP.name.slice(0, 1)}</div>
  ) : (
    <img className="owner" src={SHOP.photo} alt={SHOP.name} onError={() => setBad(true)} />
  );
}
