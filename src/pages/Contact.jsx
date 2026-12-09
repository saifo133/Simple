import { useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { useLang, useSeo } from "../lib/i18n";
import { services } from "../data/services";
import { site, waLink } from "../data/site";
import { ContactList } from "../components/Layout";
import { WhatsAppButton } from "../components/ui";

const today = () => {
  const d = new Date();
  return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
};
const digits = (s) =>
  s.replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 1632).replace(/[\s\-()]/g, "");
const check = {
  name: (v) =>
    v.trim().length >= 3
      ? ""
      : [
          "اكتب اسمك الكامل (3 أحرف على الأقل).",
          "Enter your full name (at least 3 characters).",
        ],
  phone: (v) =>
    /^(07[789]\d{7}|(\+|00)\d{8,14})$/.test(digits(v))
      ? ""
      : [
          "اكتب رقماً صحيحاً، مثل 07XXXXXXXX أو بصيغة دولية.",
          "Enter a valid number, e.g. 07XXXXXXXX or international format.",
        ],
  email: (v) =>
    !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
      ? ""
      : ["البريد الإلكتروني غير صحيح.", "That email address is not valid."],
  service: (v) => (v ? "" : ["اختر الخدمة المطلوبة.", "Choose a service."]),
  date: (v) =>
    !v
      ? ["حدد تاريخ المناسبة.", "Pick the event date."]
      : v < today()
        ? [
            "التاريخ يجب أن يكون اليوم أو بعده.",
            "The date cannot be in the past.",
          ]
        : "",
  location: (v) =>
    v.trim() ? "" : ["اكتب موقع المناسبة.", "Enter the event location."],
  details: () => "",
};

export default function Contact() {
  const { tr, pick } = useLang();
  useSeo(
    tr("تواصل معنا", "Contact us"),
    tr(
      "اطلب عرض سعر من SIMPLE لمناسبتك.",
      "Request a quote from SIMPLE for your occasion.",
    ),
  );
  const [params] = useSearchParams();
  const { state } = useLocation();
  const options = [
    ...services.map((s) => [s.slug, pick(s.name)]),
    ["product", tr("طلب منتج", "Product order")],
    ["other", tr("أخرى", "Other")],
  ];
  const asked = params.get("service");
  const [f, setF] = useState({
    name: "",
    phone: "",
    email: "",
    service: options.some(([k]) => k === asked) ? asked : "",
    date: "",
    location: "",
    details: state?.message ?? "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [copied, setCopied] = useState(false);

  const svcName = (k) =>
    services.find((s) => s.slug === k)?.name.ar ??
    (k === "product" ? "طلب منتج" : "أخرى");
  // The message always goes to the shop in Arabic, in a tidy WhatsApp layout (*bold* labels, one field per line).
  const summary = () => {
    const rows = [
      ["👤 الاسم", f.name.trim()],
      ["📞 الهاتف", digits(f.phone)],
      ["✉️ البريد", f.email.trim()],
      ["🌸 الخدمة", svcName(f.service)],
      ["📅 تاريخ المناسبة", f.date.split("-").reverse().join("/")],
      ["📍 موقع المناسبة", f.location.trim()],
    ];
    const lines = rows.filter(([, v]) => v).map(([k, v]) => `*${k}:* ${v}`);
    const details = f.details.trim();
    return [
      "السلام عليكم، أرغب بطلب عرض سعر من SIMPLE 🌷",
      "",
      "*📝 تفاصيل الطلب*",
      "───────────",
      ...lines,
      ...(details ? ["", "*💬 تفاصيل إضافية:*", details] : []),
      "",
      "شكراً لكم.",
    ].join("\n");
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = Object.fromEntries(
      Object.entries(check)
        .map(([k, fn]) => [k, fn(f[k])])
        .filter(([, m]) => m),
    );
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      setStatus("invalid");
      e.target.elements[first].focus();
      return;
    }
    if (site.formEndpoint) {
      setStatus("sending");
      try {
        const r = await fetch(site.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(f),
        });
        setStatus(r.ok ? "sent" : "failed");
      } catch {
        setStatus("failed");
      }
    } else if (site.whatsapp) {
      const url = waLink(summary());
      const w = window.open(url, "_blank"); // not 'noopener': that makes open() return null even when it worked
      if (w) w.opener = null;
      else window.location.assign(url); // popup blocked: open in this tab
      setStatus("whatsapp");
    } else setStatus("unconfigured");
  };

  const field = (name, label, props = {}, Tag = "input") => (
    <div className={`field ${props.wide ? "wide" : ""}`}>
      <label htmlFor={name}>{label}</label>
      <Tag
        id={name}
        name={name}
        value={f[name]}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `${name}-err` : undefined}
        onChange={(e) => {
          setF({ ...f, [name]: e.target.value });
          setStatus("idle");
          if (errors[name])
            setErrors({ ...errors, [name]: check[name](e.target.value) });
        }}
        {...{ ...props, wide: undefined }}
      />
      {errors[name] && <small id={`${name}-err`}>{tr(...errors[name])}</small>}
    </div>
  );

  const notes = {
    invalid: [
      "bad",
      tr(
        "يرجى تصحيح الحقول المحددة.",
        "Please correct the highlighted fields.",
      ),
    ],
    sent: [
      "good",
      tr(
        "وصلنا طلبك، شكراً لك. سنتواصل معك.",
        "Thank you, your request was sent. We will be in touch.",
      ),
    ],
    failed: [
      "bad",
      tr(
        "تعذّر الإرسال. حاول مرة أخرى أو انسخ الطلب.",
        "Sending failed. Try again or copy your request.",
      ),
    ],
    whatsapp: [
      "good",
      tr(
        "فتحنا واتساب ومعه رسالتك كاملة. اضغط إرسال هناك لتصلنا.",
        "WhatsApp opened with your full request. Press send there to reach us.",
      ),
    ],
    unconfigured: [
      "bad",
      tr(
        "لم يُرسل الطلب بعد: قناة الاستقبال غير مفعّلة حالياً. يمكنك نسخ تفاصيله.",
        "Not sent: no receiving channel is set up yet. You can copy your request.",
      ),
    ],
  };

  return (
    <>
      <div className="wrap page-head">
        <h1>{tr("تواصل معنا", "Contact us")}</h1>
        <p>
          {tr(
            "أرسل تفاصيل مناسبتك لتحصل على عرض سعر.",
            "Send your event details to get a quote.",
          )}
        </p>
      </div>
      <div className="wrap two contact section-end">
        <form onSubmit={submit} noValidate>
          {field("name", tr("الاسم الكامل", "Full name"), {
            autoComplete: "name",
          })}
          {field("phone", tr("رقم الهاتف", "Phone number"), {
            type: "tel",
            dir: "ltr",
            autoComplete: "tel",
          })}
          {field(
            "email",
            tr("البريد الإلكتروني (اختياري)", "Email (optional)"),
            { type: "email", dir: "ltr", autoComplete: "email" },
          )}
          {field(
            "service",
            tr("الخدمة المطلوبة", "Service required"),
            {
              children: [
                <option key="" value="">
                  {tr("اختر…", "Select…")}
                </option>,
                ...options.map(([k, n]) => (
                  <option key={k} value={k}>
                    {n}
                  </option>
                )),
              ],
            },
            "select",
          )}
          {field("date", tr("تاريخ المناسبة", "Event date"), {
            type: "date",
            min: today(),
          })}
          {field("location", tr("موقع المناسبة", "Event location"), {
            placeholder: tr(
              "المدينة والمنطقة أو اسم القاعة",
              "City, area or venue",
            ),
          })}
          {field(
            "details",
            tr("تفاصيل إضافية", "Additional details"),
            { rows: 5, wide: true },
            "textarea",
          )}
          <div className="wide">
            <button className="btn" disabled={status === "sending"}>
              {status === "sending"
                ? tr("جارٍ الإرسال…", "Sending…")
                : tr("أرسل الطلب", "Send request")}
            </button>
          </div>
          <div className="wide" role="status">
            {notes[status] && (
              <div className={`note ${notes[status][0]}`}>
                <p>{notes[status][1]}</p>
                {status === "whatsapp" && (
                  <a
                    className="btn"
                    href={waLink(summary())}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {tr(
                      "لم يفتح واتساب؟ اضغط هنا",
                      "WhatsApp did not open? Tap here",
                    )}
                  </a>
                )}
                {["failed", "unconfigured", "whatsapp"].includes(status) && (
                  <button
                    type="button"
                    className="btn ghost"
                    onClick={() =>
                      navigator.clipboard
                        ?.writeText(summary())
                        .then(() => setCopied(true))
                    }
                  >
                    {copied
                      ? tr("تم النسخ", "Copied")
                      : tr("انسخ الطلب", "Copy request")}
                  </button>
                )}
              </div>
            )}
          </div>
        </form>
        <aside className="panel">
          <h2>{tr("معلومات التواصل", "Contact details")}</h2>
          <ContactList />
          {site.mapEmbed && (
            <iframe
              className="map"
              title={tr("موقع المتجر", "Shop location")}
              src={site.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}
          {site.whatsapp ? (
            <WhatsAppButton className="btn" />
          ) : (
            <p className="soon">
              {tr(
                "زر واتساب يُفعّل عند إضافة الرقم.",
                "The WhatsApp button activates once a number is added.",
              )}
            </p>
          )}
        </aside>
      </div>
    </>
  );
}
