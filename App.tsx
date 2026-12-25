import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown, ArrowRight, Check, ChevronDown, Feather, Footprints, Grip,
  Instagram, Mail, MessageCircle, Minus, Plus, Ruler, Scale, ShieldCheck,
  Truck, Waves, Wind, Zap,
} from "lucide-react";
import blackShoe from "container:///mnt/data/src/assets/6c30e1d1aa1c07e4-image_160083eef881.webp";
import whiteShoe from "container:///mnt/data/src/assets/98020c9b51853fdc-image_4297da1872f8.webp";

type ColorName = "Noir" | "Abyed";
type Mode = "JRI" | "SALLE";

const WA = "https://wa.me/212681791584";
const SIZES = [39, 40, 41, 42, 43, 44];

function Logo({ light = true, className = "h-9 w-11" }: { light?: boolean; className?: string }) {
  const fill = light ? "#ffffff" : "#0a0a0a";
  return (
    <svg viewBox="0 0 64 48" className={className} role="img" aria-label="ZAYRO" fill={fill}>
      <polygon points="14,2 26,2 16,32 4,32" />
      <polygon points="34,2 46,2 36,32 24,32" />
      <rect x="2" y="39" width="60" height="7" />
    </svg>
  );
}

const MODES: Record<Mode, { label: string; headline: string; intro: string; benefits: { icon: typeof Wind; title: string; text: string }[] }> = {
  JRI: {
    label: "JRI",
    headline: "Faite pour avancer. Encore et encore.",
    intro: "Le mode course de la RUSH 01 : une foulée qui roule, un pied qui respire, rien qui te retient.",
    benefits: [
      { icon: Waves, title: "Rocker EVA sculpté", text: "La semelle EVA bascule vers l’avant à chaque appui pour enchaîner les foulées sans casser le rythme." },
      { icon: Feather, title: "Légèreté qui s’oublie", text: "Une construction épurée, pensée pour que la chaussure disparaisse et qu’il ne reste que la route." },
      { icon: Wind, title: "Mesh respirant", text: "Le mesh engineered laisse l’air circuler pour garder le pied frais, du premier au dernier kilomètre." },
    ],
  },
  SALLE: {
    label: "LA SALLE",
    headline: "Stable sous la charge. Solide dans l’effort.",
    intro: "Le mode salle de la RUSH 01 : un talon ancré, un grip qui mord, un équilibre que tu sens dès le premier squat.",
    benefits: [
      { icon: AnchorIcon, title: "Heel stable", text: "Le talon stable verrouille l’arrière du pied pour pousser fort sans partir de travers." },
      { icon: Grip, title: "Grip caoutchouc", text: "Le caoutchouc au talon et à l’avant accroche le sol, en fente, en soulevé ou en déplacement latéral." },
      { icon: Scale, title: "Équilibre squat", text: "Une base plate et sûre qui répartit la charge et te garde centré, rep après rep." },
    ],
  },
};
function AnchorIcon(props: { className?: string }) {
  return <Footprints className={props.className} />;
}

const HOTSPOTS = [
  { id: "mesh", n: "01", label: "Mesh", x: "34%", y: "36%", title: "Mesh engineered respirant", text: "Une maille technique qui épouse le pied, laisse passer l’air et tient le médio-pied sans le comprimer. Fraîcheur en course, maintien à la salle." },
  { id: "eva", n: "02", label: "Semelle EVA", x: "52%", y: "74%", title: "Semelle EVA sculptée rocker", text: "L’EVA est sculptée en courbe rocker : elle absorbe l’impact puis te relance vers l’avant. C’est le moteur de la foulée RUSH 01." },
  { id: "grip", n: "03", label: "Grip", x: "80%", y: "80%", title: "Grip caoutchouc talon + avant", text: "Du caoutchouc là où ça compte — talon et avant-pied — pour accrocher le bitume comme le sol de la salle, sans alourdir la chaussure." },
  { id: "logo", n: "04", label: "Logo 9 cm", x: "60%", y: "44%", title: "Logo ZAYRO 9 cm, au centre", text: "Les deux barres inclinées et leur ligne, en 9 cm plein centre de la chaussure. Pas de texte, pas de bruit : on reconnaît ZAYRO de loin." },
];

const SPECS = [
  ["Tige", "Engineered mesh respirant"],
  ["Semelle", "EVA sculptée, géométrie rocker"],
  ["Grip", "Caoutchouc talon + avant-pied"],
  ["Talon", "Stable, base ancrée pour la salle"],
  ["Signature", "Logo ZAYRO 9 cm, au centre"],
  ["Tailles", "39 — 44"],
  ["Couleurs", "Noir · Abyed"],
  ["Usage", "Running + gym / la salle"],
];

const GUIDE: [number, string][] = [[39, "24,5 cm"], [40, "25,0 cm"], [41, "25,7 cm"], [42, "26,4 cm"], [43, "27,1 cm"], [44, "27,8 cm"]];

const FAQ = [
  { q: "Comment se passe la livraison ?", a: "Tu passes ta précommande ici ou sur WhatsApp, on te confirme les détails en message, puis on organise la livraison dans ta ville. Les frais et délais exacts te sont confirmés avant l’envoi — aucun prix n’est annoncé avant le lancement officiel." },
  { q: "Quelle taille choisir ?", a: "Prends ta taille habituelle en running. Entre deux tailles, ou si tu as le pied large, monte d’une taille. Le guide des tailles ci-dessus te donne la longueur de pied correspondante, de 39 à 44." },
  { q: "C’est quoi la précommande ?", a: "La RUSH 01 arrive en premier drop. En précommandant, tu réserves ta paire — couleur et taille — avant l’ouverture officielle. Le prix de lancement sera annoncé très bientôt, et tu seras prévenu en premier sur WhatsApp." },
  { q: "Et si la taille ne me va pas ?", a: "Pas de stress : l’échange de taille est possible selon le stock disponible. Écris-nous sur WhatsApp dès la réception et on trouve la bonne pointure ensemble." },
];

export default function App() {
  const [color, setColor] = useState<ColorName>("Noir");
  const [mode, setMode] = useState<Mode>("JRI");
  const [size, setSize] = useState<number>(42);
  const [hotspot, setHotspot] = useState(HOTSPOTS[0]);
  const [guideOpen, setGuideOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [formInView, setFormInView] = useState(false);
  const [form, setForm] = useState({ nom: "", ville: "", adresse: "", tel: "", quantite: 1 });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [waLink, setWaLink] = useState<string | null>(null);
  const formRef = useRef<HTMLElement | null>(null);

  const dark = color === "Noir";
  const shoe = dark ? blackShoe : whiteShoe;
  const shoeAlt = dark ? "ZAYRO RUSH 01 — coloris Noir" : "ZAYRO RUSH 01 — coloris Abyed";

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("is-visible"); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!formRef.current) return;
    const io = new IntersectionObserver(([e]) => setFormInView(e.isIntersecting), { threshold: 0.08 });
    io.observe(formRef.current);
    return () => io.disconnect();
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const orderMessage = useMemo(() => {
    const lines = [
      "Salam ZAYRO ! Je veux précommander la RUSH 01.",
      "",
      `Nom complet : ${form.nom.trim()}`,
      `Ville : ${form.ville.trim()}`,
      `Adresse : ${form.adresse.trim()}`,
      `Téléphone : ${form.tel.trim()}`,
      `Couleur : ${color}`,
      `Taille : ${size}`,
      `Quantité : ${form.quantite}`,
    ];
    return `${WA}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [form, color, size]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.nom.trim().length < 3) errs.nom = "Écris ton nom complet (3 lettres minimum).";
    if (form.ville.trim().length < 2) errs.ville = "Écris ta ville.";
    if (form.adresse.trim().length < 6) errs.adresse = "Écris ton adresse complète (rue, quartier…).";
    const digits = form.tel.replace(/[^\d]/g, "");
    if (digits.length < 9) errs.tel = "Numéro incomplet — vérifie ton téléphone (ex. 06 12 34 56 78).";
    if (!SIZES.includes(size)) errs.taille = "Choisis une taille entre 39 et 44.";
    if (form.quantite < 1) errs.quantite = "Quantité minimum : 1 paire.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setWaLink(null);
      const first = Object.keys(errs)[0];
      document.getElementById(`field-${first}`)?.focus();
      return;
    }
    setWaLink(orderMessage);
    window.open(orderMessage, "_blank", "noopener");
  }

  const set = (k: keyof typeof form, v: string | number) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((er) => ({ ...er, [k]: "" }));
    setWaLink(null);
  };

  const ColorSwitcher = ({ onDark }: { onDark: boolean }) => (
    <div className="inline-flex" role="group" aria-label="Choisir la couleur">
      {(["Noir", "Abyed"] as ColorName[]).map((c) => {
        const active = color === c;
        return (
          <button
            key={c}
            type="button"
            aria-pressed={active}
            onClick={() => setColor(c)}
            className={`flex items-center gap-2.5 border px-4 py-2.5 font-display text-sm font-800 uppercase tracking-widest transition-colors sm:px-5 ${
              active
                ? onDark ? "border-white bg-white text-black" : "border-black bg-black text-white"
                : onDark ? "border-[var(--line-dark)] bg-transparent text-white hover:border-white" : "border-[var(--line-light)] bg-transparent text-black hover:border-black"
            }`}
            style={{ fontWeight: 800 }}
          >
            <span className={`h-3.5 w-3.5 rounded-full border ${c === "Noir" ? "border-neutral-500 bg-black" : "border-neutral-400 bg-white"}`} />
            {c}
            {active && <Check className="h-4 w-4" />}
          </button>
        );
      })}
    </div>
  );

  const inputCls = (bad?: string) =>
    `w-full border bg-white px-4 py-3.5 text-base text-black outline-none transition-colors placeholder:text-[var(--gris-500)] focus:border-black ${bad ? "border-black ring-2 ring-black/70" : "border-[var(--gris-300)]"}`;

  return (
    <div
      data-safe-area-inset-root
      className="min-h-screen overflow-x-clip bg-[var(--noir)] text-white"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
    >
      {/* ---------- NAV ---------- */}
      <header
        data-safe-area-sticky-top
        className="sticky z-40 border-b border-[var(--line-dark)] bg-[var(--noir)]/92 backdrop-blur-md"
        style={{ top: "var(--safe-area-inset-top)" }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-3" aria-label="ZAYRO — retour en haut">
            <Logo className="h-8 w-10 shrink-0" />
            <span className="font-display text-xl font-black italic tracking-wide">ZAYRO</span>
          </button>
          <nav className="hidden items-center gap-8 font-display text-sm font-bold uppercase tracking-widest md:flex" aria-label="Navigation principale">
            <button type="button" onClick={() => scrollTo("model")} className="hover:opacity-60">Model</button>
            <button type="button" onClick={() => scrollTo("technologie")} className="hover:opacity-60">Technologie</button>
            <button type="button" onClick={() => scrollTo("commander")} className="hover:opacity-60">Commander</button>
          </nav>
          <a href={WA} target="_blank" rel="noopener" className="flex items-center gap-2 bg-white px-3.5 py-2.5 font-display text-sm font-extrabold uppercase tracking-wide text-black transition-transform hover:-translate-y-0.5 sm:px-5">
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </div>
      </header>

      {/* ---------- HERO ---------- */}
      <section className={`relative overflow-hidden transition-colors duration-700 ${dark ? "bg-[var(--noir)] text-white" : "bg-[var(--gris-100)] text-black"}`}>
        <div aria-hidden className={`font-display pointer-events-none absolute left-1/2 top-[4%] w-full max-w-full -translate-x-1/2 text-center text-[clamp(4.6rem,21vw,17rem)] font-black italic leading-[0.88] tracking-tighter ${dark ? "outline-text" : "outline-text-dark"}`}>
          RUSH<br />01
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-6 px-4 pb-14 pt-10 sm:px-6 lg:min-h-[calc(100svh-64px)] lg:grid-cols-2 lg:items-center lg:pb-20 lg:pt-6">
          <div className="relative z-10 order-2 lg:order-1">
            <p className={`font-display text-sm font-extrabold uppercase tracking-[0.3em] ${dark ? "text-[var(--gris-300)]" : "text-[var(--gris-700)]"}`}>
              ZAYRO RUSH 01 — Running + La Salle
            </p>
            <h1 className="font-display mt-4 text-[clamp(2.9rem,11vw,6.2rem)] font-black italic uppercase leading-[0.95] tracking-tight">
              Jri.<br />T’entraîna.<br />Kamal.
            </h1>
            <p className={`mt-5 max-w-md text-lg leading-relaxed ${dark ? "text-[var(--gris-300)]" : "text-[var(--gris-700)]"}`}>
              Une seule paire pour la route et pour la salle. Rocker EVA pour courir, talon stable pour pousser. Bera sandoq — sans compromis.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => scrollTo("commander")} className={`group flex items-center gap-2 px-7 py-4 font-display text-base font-extrabold uppercase tracking-wide transition-transform hover:-translate-y-0.5 ${dark ? "bg-white text-black" : "bg-black text-white"}`}>
                Commander <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button type="button" onClick={() => scrollTo("model")} className={`flex items-center gap-2 border px-7 py-4 font-display text-base font-extrabold uppercase tracking-wide ${dark ? "border-white/40 hover:border-white" : "border-black/40 hover:border-black"}`}>
                Découvrir <ArrowDown className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-9">
              <p className={`mb-3 font-display text-xs font-bold uppercase tracking-[0.25em] ${dark ? "text-[var(--gris-500)]" : "text-[var(--gris-700)]"}`}>Coloris — {color}</p>
              <ColorSwitcher onDark={dark} />
            </div>
          </div>

          <div className="relative order-1 lg:order-2">
            <div aria-hidden className={`absolute inset-x-4 top-1/2 h-[62%] -translate-y-1/2 -rotate-3 transition-colors duration-700 sm:inset-x-10 ${dark ? "bg-[var(--noir-3)]" : "bg-white"}`} style={{ clipPath: "polygon(4% 0,100% 6%,96% 100%,0 92%)" }} />
            <img
              key={color}
              src={shoe}
              alt={shoeAlt}
              className="shoe-float relative z-10 mx-auto w-full max-w-[640px] object-contain drop-shadow-[0_45px_45px_rgba(0,0,0,0.45)]"
            />
            <p className={`relative z-10 mt-2 text-center font-display text-sm font-extrabold uppercase tracking-[0.35em] ${dark ? "text-[var(--gris-300)]" : "text-[var(--gris-700)]"}`}>
              RUSH 01 · {color}
            </p>
          </div>
        </div>
      </section>

      {/* ---------- MARQUEE ---------- */}
      <div className="overflow-hidden border-y border-[var(--line-dark)] bg-white py-3 text-black" aria-hidden>
        <div className="marquee-track w-full max-w-full overflow-hidden whitespace-nowrap font-display text-xl font-black italic uppercase tracking-wide">
          {"RUNNING • LA SALLE • ZAYRO RUSH 01 • ".repeat(6)}
        </div>
      </div>

      {/* ---------- MODEL / MODE ---------- */}
      <section id="model" className={`transition-colors duration-700 ${dark ? "bg-[var(--noir)] text-white" : "bg-[var(--gris-100)] text-black"}`}>
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={`font-display text-sm font-extrabold uppercase tracking-[0.3em] ${dark ? "text-[var(--gris-500)]" : "text-[var(--gris-700)]"}`}>Le model — hybride</p>
              <h2 className="font-display mt-3 max-w-2xl text-[clamp(2rem,6vw,3.6rem)] font-black italic uppercase leading-[1.02]">{MODES[mode].headline}</h2>
            </div>
            <div className={`inline-flex border ${dark ? "border-[var(--line-dark)]" : "border-[var(--line-light)]"}`} role="group" aria-label="Choisir le mode">
              {(Object.keys(MODES) as Mode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  onClick={() => setMode(m)}
                  className={`px-5 py-3.5 font-display text-base font-extrabold uppercase tracking-widest transition-colors sm:px-8 ${
                    mode === m ? (dark ? "bg-white text-black" : "bg-black text-white") : dark ? "text-white hover:bg-white/10" : "text-black hover:bg-black/5"
                  }`}
                >
                  {MODES[m].label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
            <div data-reveal className="relative">
              <div aria-hidden className={`absolute inset-x-2 top-1/2 h-[66%] -translate-y-1/2 rotate-2 transition-colors duration-700 ${dark ? "bg-[var(--noir-3)]" : "bg-white"}`} style={{ clipPath: "polygon(0 8%,96% 0,100% 90%,5% 100%)" }} />
              <img key={`model-${color}`} src={shoe} alt={shoeAlt} className="relative z-10 w-full -rotate-3 object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.4)]" />
              <div className="relative z-10 mt-4 flex flex-wrap items-center justify-between gap-4">
                <ColorSwitcher onDark={dark} />
                <p className={`font-display text-sm font-bold uppercase tracking-widest ${dark ? "text-[var(--gris-300)]" : "text-[var(--gris-700)]"}`}>Taille {size} · {color}</p>
              </div>
            </div>

            <div data-reveal>
              <p className={`text-lg leading-relaxed ${dark ? "text-[var(--gris-300)]" : "text-[var(--gris-700)]"}`}>{MODES[mode].intro}</p>
              <div key={mode} className="mt-8 divide-y divide-[var(--line-dark)]" style={{ borderColor: dark ? undefined : "transparent" }}>
                {MODES[mode].benefits.map((b, i) => (
                  <div key={b.title} className={`flex gap-5 py-6 ${i > 0 ? `border-t ${dark ? "border-[var(--line-dark)]" : "border-[var(--line-light)]"}` : ""}`}>
                    <span className={`flex h-12 w-12 shrink-0 items-center justify-center ${dark ? "bg-white text-black" : "bg-black text-white"}`}>
                      <b.icon className="h-6 w-6" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-extrabold uppercase tracking-wide">{b.title}</h3>
                      <p className={`mt-1.5 leading-relaxed ${dark ? "text-[var(--gris-300)]" : "text-[var(--gris-700)]"}`}>{b.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button type="button" onClick={() => scrollTo("commander")} className={`mt-4 flex items-center gap-2 px-6 py-3.5 font-display text-sm font-extrabold uppercase tracking-wide transition-transform hover:-translate-y-0.5 ${dark ? "bg-white text-black" : "bg-black text-white"}`}>
                Précommander en {color} <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- ANATOMIE / TECHNOLOGIE ---------- */}
      <section id="technologie" className="bg-white text-black">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div data-reveal>
            <p className="font-display text-sm font-extrabold uppercase tracking-[0.3em] text-[var(--gris-700)]">Technologie — anatomie</p>
            <h2 className="font-display mt-3 text-[clamp(2rem,6vw,3.6rem)] font-black italic uppercase leading-[1.02]">Touche. Explore.<br />Comprends la paire.</h2>
          </div>

          <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.35fr_1fr]">
            <div data-reveal className="relative bg-[var(--gris-100)] p-4 sm:p-8" style={{ clipPath: "polygon(0 0,100% 2%,99% 100%,1% 98%)" }}>
              <div className="relative">
                <img src={shoe} alt={`${shoeAlt} — vue anatomie`} className="w-full object-contain" />
                {HOTSPOTS.map((h) => {
                  const active = hotspot.id === h.id;
                  return (
                    <button
                      key={h.id}
                      type="button"
                      aria-pressed={active}
                      aria-label={`Point ${h.label}`}
                      onClick={() => setHotspot(h)}
                      className={`absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-display text-xs font-black transition-transform hover:scale-110 sm:h-12 sm:w-12 sm:text-sm ${
                        active ? "bg-black text-white" : "hotspot-pulse bg-white text-black ring-2 ring-black"
                      }`}
                      style={{ left: h.x, top: h.y }}
                    >
                      {h.n}
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {HOTSPOTS.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    aria-pressed={hotspot.id === h.id}
                    onClick={() => setHotspot(h)}
                    className={`border px-3.5 py-2 font-display text-xs font-extrabold uppercase tracking-widest ${hotspot.id === h.id ? "border-black bg-black text-white" : "border-[var(--gris-300)] bg-white hover:border-black"}`}
                  >
                    {h.n} · {h.label}
                  </button>
                ))}
              </div>
            </div>

            <div data-reveal className="bg-[var(--noir)] p-7 text-white sm:p-9 lg:sticky lg:top-28">
              <Logo className="h-8 w-11" />
              <p className="font-display mt-6 text-sm font-extrabold uppercase tracking-[0.3em] text-[var(--gris-500)]">{hotspot.n} — {hotspot.label}</p>
              <h3 key={hotspot.id} className="font-display mt-2 text-3xl font-black italic uppercase leading-tight">{hotspot.title}</h3>
              <p className="mt-4 leading-relaxed text-[var(--gris-300)]">{hotspot.text}</p>
              <div className="mt-7 flex gap-2" aria-hidden>
                {HOTSPOTS.map((h) => (
                  <span key={h.id} className={`h-1.5 flex-1 ${h.id === hotspot.id ? "bg-white" : "bg-white/25"}`} />
                ))}
              </div>
            </div>
          </div>

          {/* Specs */}
          <div data-reveal className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <h3 className="font-display text-[clamp(1.8rem,5vw,2.8rem)] font-black italic uppercase leading-tight">Specs.<br />Rien de trop.</h3>
              <p className="mt-4 max-w-sm leading-relaxed text-[var(--gris-700)]">Chaque élément de la RUSH 01 a un travail précis — courir, pousser, durer. Le reste, on l’a enlevé.</p>
              <div className="mt-6 flex items-center gap-3 font-display text-sm font-extrabold uppercase tracking-widest">
                <Zap className="h-5 w-5" /> Précommande — prix de lancement bientôt
              </div>
            </div>
            <dl className="divide-y divide-[var(--line-light)] border-y border-[var(--line-light)]">
              {SPECS.map(([k, v], i) => (
                <div key={k} className="flex items-baseline gap-4 py-4 sm:gap-8">
                  <span className="font-display text-sm font-black text-[var(--gris-500)]">{String(i + 1).padStart(2, "0")}</span>
                  <dt className="w-24 shrink-0 font-display text-sm font-extrabold uppercase tracking-widest sm:w-32">{k}</dt>
                  <dd className="min-w-0 text-base font-medium sm:text-lg">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Tailles */}
          <div data-reveal className="mt-20 bg-[var(--gris-100)] p-6 sm:p-10">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="font-display text-sm font-extrabold uppercase tracking-[0.3em] text-[var(--gris-700)]">Tailles 39 — 44</p>
                <h3 className="font-display mt-2 text-3xl font-black italic uppercase sm:text-4xl">Choisis ta taille : {size}</h3>
              </div>
              <button type="button" aria-expanded={guideOpen} onClick={() => setGuideOpen((o) => !o)} className="flex items-center gap-2 border border-black px-5 py-3 font-display text-sm font-extrabold uppercase tracking-wide hover:bg-black hover:text-white">
                <Ruler className="h-4 w-4" /> Guide des tailles
                <ChevronDown className={`h-4 w-4 transition-transform ${guideOpen ? "rotate-180" : ""}`} />
              </button>
            </div>
            <div className="mt-7 grid grid-cols-3 gap-2.5 sm:grid-cols-6" role="group" aria-label="Choisir la taille">
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={size === s}
                  onClick={() => setSize(s)}
                  className={`py-4 font-display text-xl font-black transition-colors ${size === s ? "bg-black text-white" : "bg-white hover:ring-2 hover:ring-black"}`}
                >
                  {s}
                </button>
              ))}
            </div>
            {guideOpen && (
              <div className="mt-7 overflow-x-auto bg-white">
                <table className="w-full min-w-[420px] text-left">
                  <thead>
                    <tr className="border-b border-[var(--line-light)] font-display text-xs font-extrabold uppercase tracking-widest text-[var(--gris-700)]">
                      <th className="px-5 py-3.5">Taille EU</th>
                      <th className="px-5 py-3.5">Longueur du pied</th>
                      <th className="px-5 py-3.5">Conseil</th>
                    </tr>
                  </thead>
                  <tbody>
                    {GUIDE.map(([s, cm]) => (
                      <tr key={s} className={`border-b border-[var(--line-light)] last:border-0 ${size === s ? "bg-[var(--gris-100)] font-bold" : ""}`}>
                        <td className="px-5 py-3 font-display font-extrabold">{s}</td>
                        <td className="px-5 py-3">{cm}</td>
                        <td className="px-5 py-3">
                          <button type="button" onClick={() => setSize(s)} className="font-display text-xs font-extrabold uppercase tracking-widest underline underline-offset-4 hover:opacity-60">
                            {size === s ? "Sélectionnée" : "Choisir"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="px-5 py-4 text-sm text-[var(--gris-700)]">Mesure ton pied le soir, talon au mur. Entre deux tailles, prends la plus grande.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---------- COMMANDER ---------- */}
      <section id="commander" ref={formRef} className="bg-[var(--noir)] text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:py-24">
          <div data-reveal>
            <p className="font-display text-sm font-extrabold uppercase tracking-[0.3em] text-[var(--gris-500)]">Commander</p>
            <h2 className="font-display mt-3 text-[clamp(2.2rem,7vw,4rem)] font-black italic uppercase leading-[1.0]">Précommande<br />ta RUSH 01.</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-[var(--gris-300)]">
              Précommande — prix de lancement bientôt. Remplis le formulaire : ta commande part directement sur notre WhatsApp, prête à envoyer.
            </p>
            <img src={shoe} alt={shoeAlt} className="mt-8 w-full max-w-[520px] -rotate-3 object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.55)]" />
            <div className="mt-6 space-y-3 text-[var(--gris-300)]">
              <p className="flex items-center gap-3"><Truck className="h-5 w-5 shrink-0 text-white" /> Livraison organisée après confirmation sur WhatsApp</p>
              <p className="flex items-center gap-3"><ShieldCheck className="h-5 w-5 shrink-0 text-white" /> Échange de taille possible selon le stock</p>
              <p className="flex items-center gap-3"><MessageCircle className="h-5 w-5 shrink-0 text-white" /> Réponse directe : +212 681-791584</p>
            </div>
          </div>

          <form data-reveal onSubmit={submit} noValidate className="h-fit bg-white p-6 text-black sm:p-9">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-display text-2xl font-black italic uppercase">Ta commande</h3>
              <Logo light={false} className="h-7 w-9 shrink-0" />
            </div>
            <p className="mt-2 font-display text-sm font-bold uppercase tracking-widest text-[var(--gris-700)]">RUSH 01 · {color} · Taille {size}</p>

            <div className="mt-7 space-y-5">
              <div>
                <label htmlFor="field-nom" className="mb-2 block font-display text-sm font-extrabold uppercase tracking-widest">Nom complet</label>
                <input id="field-nom" value={form.nom} onChange={(e) => set("nom", e.target.value)} placeholder="Ex. Yassine El Amrani" autoComplete="name" className={inputCls(errors.nom)} />
                {errors.nom && <p role="alert" className="mt-2 text-sm font-semibold">{errors.nom}</p>}
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="field-ville" className="mb-2 block font-display text-sm font-extrabold uppercase tracking-widest">Ville</label>
                  <input id="field-ville" value={form.ville} onChange={(e) => set("ville", e.target.value)} placeholder="Ex. Casablanca" autoComplete="address-level2" className={inputCls(errors.ville)} />
                  {errors.ville && <p role="alert" className="mt-2 text-sm font-semibold">{errors.ville}</p>}
                </div>
                <div>
                  <label htmlFor="field-tel" className="mb-2 block font-display text-sm font-extrabold uppercase tracking-widest">Téléphone</label>
                  <input id="field-tel" value={form.tel} onChange={(e) => set("tel", e.target.value)} placeholder="06 12 34 56 78" inputMode="tel" autoComplete="tel" className={inputCls(errors.tel)} />
                  {errors.tel && <p role="alert" className="mt-2 text-sm font-semibold">{errors.tel}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="field-adresse" className="mb-2 block font-display text-sm font-extrabold uppercase tracking-widest">Adresse</label>
                <textarea id="field-adresse" value={form.adresse} onChange={(e) => set("adresse", e.target.value)} placeholder="Rue, quartier, repère…" rows={2} autoComplete="street-address" className={inputCls(errors.adresse)} />
                {errors.adresse && <p role="alert" className="mt-2 text-sm font-semibold">{errors.adresse}</p>}
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                <div>
                  <label htmlFor="field-taille" className="mb-2 block font-display text-sm font-extrabold uppercase tracking-widest">Taille</label>
                  <select id="field-taille" value={size} onChange={(e) => { setSize(Number(e.target.value)); setWaLink(null); }} className={inputCls(errors.taille)}>
                    {SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.taille && <p role="alert" className="mt-2 text-sm font-semibold">{errors.taille}</p>}
                </div>
                <div>
                  <label htmlFor="field-couleur" className="mb-2 block font-display text-sm font-extrabold uppercase tracking-widest">Couleur</label>
                  <select id="field-couleur" value={color} onChange={(e) => { setColor(e.target.value as ColorName); setWaLink(null); }} className={inputCls()}>
                    <option value="Noir">Noir</option>
                    <option value="Abyed">Abyed</option>
                  </select>
                </div>
                <div>
                  <span className="mb-2 block font-display text-sm font-extrabold uppercase tracking-widest">Quantité</span>
                  <div className="flex items-stretch border border-[var(--gris-300)]">
                    <button type="button" aria-label="Diminuer la quantité" onClick={() => set("quantite", Math.max(1, form.quantite - 1))} className="flex w-11 items-center justify-center hover:bg-[var(--gris-100)] disabled:opacity-30" disabled={form.quantite <= 1}>
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="flex flex-1 items-center justify-center py-3.5 font-display text-lg font-black" aria-live="polite">{form.quantite}</span>
                    <button type="button" aria-label="Augmenter la quantité" onClick={() => set("quantite", Math.min(10, form.quantite + 1))} className="flex w-11 items-center justify-center hover:bg-[var(--gris-100)] disabled:opacity-30" disabled={form.quantite >= 10}>
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  {errors.quantite && <p role="alert" className="mt-2 text-sm font-semibold">{errors.quantite}</p>}
                </div>
              </div>
            </div>

            <button type="submit" className="mt-8 flex w-full items-center justify-center gap-2.5 bg-black px-6 py-4.5 py-4 font-display text-base font-extrabold uppercase tracking-wide text-white transition-transform hover:-translate-y-0.5">
              <MessageCircle className="h-5 w-5" /> Envoyer sur WhatsApp
            </button>
            <p className="mt-3 text-center text-sm text-[var(--gris-700)]">Précommande — prix de lancement bientôt. Aucun paiement maintenant.</p>
            {waLink && (
              <div className="mt-5 border border-black bg-[var(--gris-100)] p-4 text-center">
                <p className="font-semibold">WhatsApp s’ouvre avec ta précommande {color}, taille {size} × {form.quantite}. Il ne reste qu’à appuyer sur envoyer.</p>
                <a href={waLink} target="_blank" rel="noopener" className="mt-2 inline-block font-display text-sm font-extrabold uppercase tracking-widest underline underline-offset-4">
                  WhatsApp ne s’est pas ouvert ? Clique ici
                </a>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="bg-[var(--gris-100)] text-black">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-24">
          <div data-reveal>
            <p className="font-display text-sm font-extrabold uppercase tracking-[0.3em] text-[var(--gris-700)]">Questions</p>
            <h2 className="font-display mt-3 text-[clamp(2rem,6vw,3.4rem)] font-black italic uppercase leading-none">Avant de jri.</h2>
          </div>
          <div data-reveal className="mt-10 divide-y divide-[var(--line-light)] border-y border-[var(--line-light)]">
            {FAQ.map((f, i) => {
              const open = faqOpen === i;
              return (
                <div key={f.q}>
                  <button type="button" aria-expanded={open} onClick={() => setFaqOpen(open ? null : i)} className="flex w-full items-center justify-between gap-4 py-5 text-left">
                    <span className="font-display text-lg font-extrabold uppercase tracking-wide sm:text-xl">{f.q}</span>
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center ${open ? "bg-black text-white" : "bg-white"}`}>
                      <ChevronDown className={`h-5 w-5 transition-transform ${open ? "rotate-180" : ""}`} />
                    </span>
                  </button>
                  {open && <p className="max-w-2xl pb-6 leading-relaxed text-[var(--gris-700)]">{f.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="bg-[var(--noir)] pb-28 text-white md:pb-0">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="flex flex-wrap items-start justify-between gap-10">
            <div>
              <div className="flex items-center gap-3">
                <Logo className="h-10 w-14" />
                <span className="font-display text-3xl font-black italic">ZAYRO</span>
              </div>
              <p className="font-display mt-4 text-lg font-extrabold italic uppercase tracking-wide text-[var(--gris-300)]">Jri. T’entraîna. Kamal.</p>
            </div>
            <nav className="flex flex-col gap-3 font-display text-sm font-bold uppercase tracking-widest" aria-label="Pied de page">
              <button type="button" onClick={() => scrollTo("model")} className="text-left hover:opacity-60">Model</button>
              <button type="button" onClick={() => scrollTo("technologie")} className="text-left hover:opacity-60">Technologie</button>
              <button type="button" onClick={() => scrollTo("commander")} className="text-left hover:opacity-60">Commander</button>
            </nav>
            <div className="space-y-3.5">
              <a href="mailto:houcineaboulala00@gmail.com" className="flex items-center gap-3 break-all hover:opacity-70">
                <Mail className="h-5 w-5 shrink-0" /> houcineaboulala00@gmail.com
              </a>
              <a href={WA} target="_blank" rel="noopener" className="flex items-center gap-3 hover:opacity-70">
                <MessageCircle className="h-5 w-5 shrink-0" /> WhatsApp +212 681-791584
              </a>
              <a href="https://instagram.com/zayro.click" target="_blank" rel="noopener" className="flex items-center gap-3 hover:opacity-70">
                <Instagram className="h-5 w-5 shrink-0" /> Instagram @zayro.click
              </a>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line-dark)] pt-6 text-sm text-[var(--gris-500)]">
            <p>© ZAYRO — RUSH 01. Running + la salle.</p>
            <p className="font-display font-bold uppercase tracking-widest">Noir · Abyed · 39—44</p>
          </div>
        </div>
      </footer>

      {/* ---------- STICKY MOBILE BAR ---------- */}
      {!formInView && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line-dark)] bg-[var(--noir)]/95 px-4 py-3 backdrop-blur-md md:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <Logo className="h-7 w-9 shrink-0" />
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-black italic uppercase">RUSH 01 · {color} · {size}</p>
                <p className="truncate text-xs text-[var(--gris-300)]">Précommande — prix bientôt</p>
              </div>
            </div>
            <button type="button" onClick={() => scrollTo("commander")} className="shrink-0 bg-white px-5 py-3 font-display text-sm font-extrabold uppercase tracking-wide text-black">
              Commander
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
