import { useState } from "react";
import { FadeIn } from "@/components/FadeIn";
import { CelticDivider, CelticKnot } from "@/components/CelticKnot";
import { Navbar } from "@/components/Navbar";
import logo from "@/assets/logo.jpg";
import pub1 from "@/assets/pub1.webp";
import pub2 from "@/assets/pub2.webp";
import pub3 from "@/assets/pub3.webp";

const hours = [
  ["Monday", "3:00 pm – 11:30 pm"],
  ["Tuesday", "3:00 pm – 11:30 pm"],
  ["Wednesday", "2:00 pm – 11:30 pm"],
  ["Thursday", "3:00 pm – 11:30 pm"],
  ["Friday", "3:00 pm – 12:30 am"],
  ["Saturday", "12:00 pm – 12:30 am"],
  ["Sunday", "1:00 pm – 11:30 pm"],
];

const menu = {
  Starters: [
    { name: "Guinness & Beef Croquettes", desc: "Slow-braised beef, mustard aioli", price: "8.50" },
    { name: "Smoked Salmon Boxty", desc: "Traditional Irish potato pancake, dill crème fraîche", price: "9.00" },
    { name: "Wild Mushroom Soup", desc: "Cream, thyme, toasted soda bread", price: "7.50" },
    { name: "Black Pudding Scotch Egg", desc: "Clonakilty pudding, apple chutney", price: "8.00" },
  ],
  Mains: [
    { name: "Reilly's Beef & Guinness Pie", desc: "Buttery shortcrust, mashed potato, gravy", price: "17.50" },
    { name: "Pan-Seared Sea Bass", desc: "Colcannon, brown butter, wilted greens", price: "21.00" },
    { name: "Lamb Shank", desc: "Slow-braised, root vegetables, red wine jus", price: "22.50" },
    { name: "Chicken Supreme", desc: "Champ potato, whiskey cream sauce", price: "18.00" },
  ],
  "Pub Classics": [
    { name: "Fish & Chips", desc: "Beer-battered cod, mushy peas, tartare", price: "16.50" },
    { name: "Bangers & Mash", desc: "Irish pork sausage, onion gravy", price: "15.00" },
    { name: "Shepherd's Pie", desc: "Minced lamb, garden peas, mash crust", price: "16.00" },
    { name: "Reilly's Reuben", desc: "Salt beef, sauerkraut, Swiss, rye", price: "14.00" },
  ],
  Desserts: [
    { name: "Sticky Toffee Pudding", desc: "Warm toffee sauce, vanilla ice cream", price: "8.00" },
    { name: "Baileys Cheesecake", desc: "Chocolate crumb, cream", price: "8.50" },
    { name: "Warm Apple Crumble", desc: "Custard or cream", price: "7.50" },
    { name: "Irish Coffee Affogato", desc: "Whiskey, espresso, vanilla ice cream", price: "8.50" },
  ],
};

const drinks = {
  "Draught & Stout": ["Guinness Draught", "Smithwick's Red Ale", "Kilkenny", "Magners Cider", "Peroni", "Heineken"],
  "Irish Whiskey": ["Jameson", "Bushmills Black Bush", "Redbreast 12", "Green Spot", "Teeling Small Batch", "Powers Gold Label"],
  "Signature Cocktails": ["Irish Old Fashioned", "Baileys Espresso Martini", "Dublin Mule", "Whiskey Sour", "Emerald Isle", "Black Velvet"],
};

const events = [
  { day: "Thursdays", title: "Traditional Live Music", desc: "Fiddle, tin whistle and bodhrán from 8pm. No cover.", icon: "🎻" },
  { day: "Fridays", title: "Live Bands & DJ Sets", desc: "The best of Irish rock, folk and pop from 9pm.", icon: "🎸" },
  { day: "Saturdays", title: "Match Day Screenings", desc: "GAA, Six Nations, Premier League on the big screens.", icon: "📺" },
  { day: "Sundays", title: "Pub Quiz Night", desc: "Teams of up to six. Prizes, pints and craic from 7pm.", icon: "🍀" },
];

const gallery = [pub1, pub2, pub3];

export function PubHome() {
  return (
    <div id="top" className="min-h-screen text-cream">
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Events />
      <Gallery />
      <Visit />
      <Reserve />
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${pub1})` }}
      />
      <div className="absolute inset-0 hero-vignette" />
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-20">
        <FadeIn>
          <img
            src={logo}
            alt="J. Reilly's Irish Pub"
            className="mx-auto h-40 w-40 sm:h-48 sm:w-48 rounded-full object-cover ring-4 ring-gold/60 shadow-2xl mb-8"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </FadeIn>
        <FadeIn delay={150}>
          <p className="text-gold uppercase tracking-[0.4em] text-xs sm:text-sm mb-4">Kingsbury · Est. Est. London</p>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl text-cream leading-tight">
            J. <span className="text-gold">Reilly's</span>
          </h1>
        </FadeIn>
        <FadeIn delay={300}>
          <p className="mt-6 text-lg sm:text-2xl font-serif italic text-cream/90">
            Traditional Irish Fare & Good Craic
          </p>
        </FadeIn>
        <FadeIn delay={450}>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#reserve"
              className="bg-gold text-primary-foreground px-8 py-4 rounded-sm font-semibold uppercase tracking-widest text-sm hover:bg-[oklch(0.85_0.14_85)] transition-colors shadow-lg"
            >
              Reserve a Table
            </a>
            <a
              href="#menu"
              className="border border-gold/70 text-gold px-8 py-4 rounded-sm font-semibold uppercase tracking-widest text-sm hover:bg-gold hover:text-primary-foreground transition-colors"
            >
              View Menu
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <FadeIn>
      <div className="text-center max-w-3xl mx-auto">
        <p className="text-gold uppercase tracking-[0.4em] text-xs mb-4">{eyebrow}</p>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-cream">{title}</h2>
        {sub && <p className="mt-6 text-cream/70 font-serif text-lg sm:text-xl leading-relaxed">{sub}</p>}
      </div>
    </FadeIn>
  );
}

function About() {
  return (
    <section id="about" className="py-24 sm:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader eyebrow="Our Story" title="A Proper Irish Welcome" />
        <CelticDivider />
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <img
              src={pub3}
              alt="Inside J. Reilly's"
              className="rounded-sm shadow-2xl ring-1 ring-gold/20 w-full h-[28rem] object-cover"
              loading="lazy"
              decoding="async"
            />
          </FadeIn>
          <FadeIn delay={150}>
            <div className="space-y-5 font-serif text-lg text-cream/85 leading-relaxed">
              <p>
                Tucked into Kingsbury Circle, <span className="text-gold">J. Reilly's</span> is a
                heritage Irish pub carrying the warmth of the old country into every pint poured
                and every plate served.
              </p>
              <p>
                From dark timber and tin ceilings to signed jerseys and the low glow of stained
                glass, every corner has a story. Come for a perfectly settled Guinness, stay for
                the trad music, the match, and the craic that only a proper Irish house can offer.
              </p>
              <p className="text-gold font-display text-2xl not-italic pt-2">
                Céad Míle Fáilte — a hundred thousand welcomes.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Menu() {
  const [tab, setTab] = useState<keyof typeof menu>("Starters");
  return (
    <section id="menu" className="py-24 sm:py-32 px-6 bg-card/40">
      <div className="max-w-6xl mx-auto">
        <SectionHeader eyebrow="From the Kitchen" title="The Menu" sub="Honest, hearty Irish cooking made from scratch, served in generous portions." />
        <CelticDivider />

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {(Object.keys(menu) as (keyof typeof menu)[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setTab(cat)}
              className={`px-5 py-2.5 text-xs sm:text-sm uppercase tracking-widest rounded-sm border transition-all ${
                tab === cat
                  ? "bg-gold text-primary-foreground border-gold"
                  : "border-gold/40 text-cream/80 hover:text-gold hover:border-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <FadeIn key={tab}>
          <div className="grid sm:grid-cols-2 gap-x-12 gap-y-6 max-w-4xl mx-auto">
            {menu[tab].map((item) => (
              <div key={item.name} className="border-b border-gold/15 pb-5">
                <div className="flex items-baseline gap-4">
                  <h3 className="font-display text-xl text-cream flex-1 min-w-0">{item.name}</h3>
                  <span className="text-gold font-serif text-lg">£{item.price}</span>
                </div>
                <p className="mt-1 text-cream/60 font-serif italic text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        <div className="mt-24">
          <FadeIn>
            <h3 className="font-display text-3xl sm:text-4xl text-center text-gold">The Bar</h3>
            <p className="text-center text-cream/60 font-serif italic mt-2">Poured with patience, served with pride</p>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {Object.entries(drinks).map(([cat, items]) => (
              <FadeIn key={cat} delay={100}>
                <div className="border border-gold/25 rounded-sm p-6 bg-background/40 h-full">
                  <h4 className="font-display text-xl text-gold mb-4 flex items-center gap-3">
                    <CelticKnot className="w-5 h-5" />
                    {cat}
                  </h4>
                  <ul className="space-y-2 font-serif text-cream/85">
                    {items.map((d) => (
                      <li key={d} className="border-b border-gold/10 pb-1.5">{d}</li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Events() {
  return (
    <section id="events" className="py-24 sm:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader eyebrow="What's On" title="Events & Nights" sub="There's always something happening at Reilly's — from trad sessions to the big match." />
        <CelticDivider />
        <div className="grid sm:grid-cols-2 gap-6">
          {events.map((e, i) => (
            <FadeIn key={e.title} delay={i * 80}>
              <div className="border border-gold/25 bg-card/60 p-8 rounded-sm h-full hover:border-gold transition-colors">
                <div className="text-4xl mb-3">{e.icon}</div>
                <p className="text-gold uppercase tracking-widest text-xs mb-2">{e.day}</p>
                <h3 className="font-display text-2xl text-cream mb-2">{e.title}</h3>
                <p className="font-serif text-cream/70">{e.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="py-24 sm:py-32 px-6 bg-card/40">
      <div className="max-w-6xl mx-auto">
        <SectionHeader eyebrow="A Glimpse Inside" title="Gallery" />
        <CelticDivider />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {gallery.concat(gallery).map((src, i) => (
            <FadeIn key={i} delay={i * 60}>
              <div className="overflow-hidden rounded-sm ring-1 ring-gold/20 group">
                <img
                  src={src}
                  alt={`J. Reilly's pub photo ${i + 1}`}
                  className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="py-24 sm:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader eyebrow="Find Us" title="Hours & Location" />
        <CelticDivider />
        <div className="grid lg:grid-cols-2 gap-10">
          <FadeIn>
            <div className="border border-gold/25 bg-card/60 rounded-sm p-8">
              <h3 className="font-display text-2xl text-gold mb-6 flex items-center gap-3">
                <CelticKnot className="w-6 h-6" /> Opening Hours
              </h3>
              <ul className="divide-y divide-gold/15 font-serif">
                {hours.map(([day, time]) => (
                  <li key={day} className="flex justify-between py-3">
                    <span className="text-cream">{day}</span>
                    <span className="text-cream/70">{time}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-gold/25">
                <h4 className="font-display text-xl text-gold mb-2">Address</h4>
                <p className="font-serif text-cream/85 leading-relaxed">
                  1 Fryent Way, Kingsbury Circle<br />
                  London NW9 9ER
                </p>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={150}>
            <div className="rounded-sm overflow-hidden ring-1 ring-gold/25 h-full min-h-[28rem]">
              <iframe
                title="J. Reilly's location"
                src="https://www.google.com/maps?q=1+Fryent+Way,+Kingsbury+Circle,+London+NW9+9ER&output=embed"
                className="w-full h-full min-h-[28rem] border-0"
                loading="lazy"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Reserve() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="reserve" className="py-24 sm:py-32 px-6 bg-card/40">
      <div className="max-w-3xl mx-auto">
        <SectionHeader eyebrow="Book Your Seat" title="Reserve a Table" sub="Drop your details below and we'll confirm by phone or email." />
        <CelticDivider />
        <FadeIn>
          {submitted ? (
            <div className="border border-gold/40 rounded-sm p-10 text-center bg-background/60">
              <CelticKnot className="w-12 h-12 mx-auto text-gold mb-4" />
              <h3 className="font-display text-3xl text-gold">Sláinte!</h3>
              <p className="mt-3 font-serif text-cream/80">
                Thanks — we've got your request and will be in touch shortly to confirm your table.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="grid sm:grid-cols-2 gap-5 border border-gold/25 rounded-sm p-6 sm:p-10 bg-background/60"
            >
              <Field label="Full Name" name="name" type="text" required />
              <Field label="Phone" name="phone" type="tel" required />
              <Field label="Email" name="email" type="email" required />
              <Field label="Guests" name="guests" type="number" min={1} max={20} defaultValue={2} required />
              <Field label="Date" name="date" type="date" required />
              <Field label="Time" name="time" type="time" required />
              <div className="sm:col-span-2 flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-gold">Special Requests</label>
                <textarea
                  name="notes"
                  rows={3}
                  className="bg-input/40 border border-gold/25 rounded-sm px-4 py-3 font-serif text-cream focus:outline-none focus:border-gold"
                />
              </div>
              <button
                type="submit"
                className="sm:col-span-2 bg-gold text-primary-foreground py-4 rounded-sm font-semibold uppercase tracking-widest text-sm hover:bg-[oklch(0.85_0.14_85)] transition-colors mt-2"
              >
                Request Reservation
              </button>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  );
}

function Field(props: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const { label, ...rest } = props;
  return (
    <div className="flex flex-col gap-2 min-w-0">
      <label className="text-xs uppercase tracking-widest text-gold">{label}</label>
      <input
        {...rest}
        className="bg-input/40 border border-gold/25 rounded-sm px-4 py-3 font-serif text-cream focus:outline-none focus:border-gold"
      />
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-gold/25 pt-16 pb-8 px-6 wood-texture">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logo} alt="J. Reilly's" className="h-12 w-12 rounded-full ring-2 ring-gold/60" loading="lazy" decoding="async" />
            <span className="font-display text-2xl text-gold">J. Reilly's</span>
          </div>
          <p className="font-serif italic text-cream/70">Traditional Irish Fare & Good Craic in the heart of Kingsbury.</p>
          <div className="flex gap-3 mt-5">
            {["facebook", "instagram", "twitter"].map((s) => (
              <a
                key={s}
                href="#"
                aria-label={s}
                className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-primary-foreground transition-colors"
              >
                <SocialIcon name={s} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display text-lg text-gold mb-4 uppercase tracking-widest text-sm">Contact</h4>
          <p className="font-serif text-cream/80 leading-relaxed">
            1 Fryent Way<br />
            Kingsbury Circle<br />
            London NW9 9ER<br />
            <a href="mailto:hello@jreillys.co.uk" className="hover:text-gold transition-colors">hello@jreillys.co.uk</a>
          </p>
        </div>
        <div>
          <h4 className="font-display text-lg text-gold mb-4 uppercase tracking-widest text-sm">Hours</h4>
          <ul className="font-serif text-cream/80 text-sm space-y-1">
            {hours.map(([day, time]) => (
              <li key={day} className="flex justify-between gap-4">
                <span>{day}</span>
                <span className="text-cream/60">{time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-gold/15 text-center text-cream/50 text-xs font-serif">
        © {new Date().getFullYear()} J. Reilly's Irish Pub. Sláinte.
      </div>
    </footer>
  );
}

function SocialIcon({ name }: { name: string }) {
  const common = { width: 18, height: 18, fill: "currentColor", viewBox: "0 0 24 24" };
  if (name === "facebook")
    return <svg {...common}><path d="M13 22v-8h3l1-4h-4V7.5c0-1.1.3-2 2-2h2V2h-3c-3 0-5 1.8-5 5v3H6v4h3v8h4z"/></svg>;
  if (name === "instagram")
    return <svg {...common}><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.3-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 3.2A6.6 6.6 0 1 0 18.6 12 6.6 6.6 0 0 0 12 5.4zm0 10.9A4.3 4.3 0 1 1 16.3 12 4.3 4.3 0 0 1 12 16.3zm6.9-11.1a1.5 1.5 0 1 0 1.5 1.5 1.5 1.5 0 0 0-1.5-1.5z"/></svg>;
  return <svg {...common}><path d="M22 5.9c-.7.3-1.5.6-2.4.7.9-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.7 4.1 4.1 0 0 0 4.7 10a4 4 0 0 1-1.9-.5v.1a4.1 4.1 0 0 0 3.3 4 4 4 0 0 1-1.9.1 4.1 4.1 0 0 0 3.8 2.9A8.2 8.2 0 0 1 2 18.3 11.6 11.6 0 0 0 8.3 20c7.5 0 11.6-6.2 11.6-11.6v-.5A8.4 8.4 0 0 0 22 5.9z"/></svg>;
}
