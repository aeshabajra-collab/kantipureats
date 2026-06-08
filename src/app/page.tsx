import Image from "next/image";

const trustSignals = [
  "Local favorite fast-food kitchen",
  "Dine-in, takeaway, and family-friendly service",
  "Signature dishes worth making a stop for",
];

const stats = [
  { value: "5+", label: "Signature dishes people ask for by name" },
  { value: "10-18 min", label: "Clear prep times for hungry walk-ins" },
  { value: "Rs. 140+", label: "Accessible pricing for students and families" },
];

const signatureDishes = [
  {
    name: "Butter Naan Basket",
    price: "Rs. 140",
    prepTime: "8 min",
    flavor: "Soft, buttery, tandoor-fresh",
    tag: "Signature bread",
    image: "/food-naan.jpg",
    description:
      "Warm naan with a lightly charred finish that feels perfect beside gravies, grills, and late-evening sharing tables.",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Butter_Garlic_Naan.jpg",
  },
  {
    name: "Keema Naan",
    price: "Rs. 280",
    prepTime: "12 min",
    flavor: "Savory masala, hearty filling",
    tag: "House special",
    image: "/food-keema-naan.jpg",
    description:
      "Stuffed naan for customers who want something richer, fuller, and memorable enough to order again next time.",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Cheese_naan_and_Garlic_naan.jpg",
  },
  {
    name: "Chicken Biryani",
    price: "Rs. 360",
    prepTime: "15 min",
    flavor: "Aromatic, layered, comforting",
    tag: "Meal favorite",
    image: "/food-biryani.jpg",
    description:
      "A proper main course with fragrant rice, masala chicken, and the kind of fullness that justifies the stop.",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Boneless_Chicken_Biryani.JPG",
  },
  {
    name: "Tandoori Chicken",
    price: "Rs. 420",
    prepTime: "18 min",
    flavor: "Smoky, charred, juicy",
    tag: "Grill pick",
    image: "/food-tandoori.jpg",
    description:
      "A visually strong plate with real grill appeal, made for sharing tables, evening cravings, and foodie recommendations.",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Tandoori_chicken-MB41.jpg",
  },
  {
    name: "Pizza Momo",
    price: "Rs. 320",
    prepTime: "14 min",
    flavor: "Cheesy, spicy, fun",
    tag: "Trending snack",
    image: "/food-pizza-momo.jpg",
    description:
      "A crowd-catching momo twist built for local snack lovers who want something indulgent, shareable, and social-media friendly.",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Momo,_an_indigenous_Asian_food.jpg",
  },
];

const menuCategories = [
  {
    title: "Tandoor & Grill",
    items: [
      "Tandoori Chicken",
      "Chicken Seekh Roll",
      "Keema Naan",
      "Butter Naan Basket",
    ],
  },
  {
    title: "Rice & Full Meals",
    items: ["Chicken Biryani", "Combo Plates", "Family Sharing Meals", "Add-on Gravies"],
  },
  {
    title: "Fun Fast Bites",
    items: ["Pizza Momo", "Paneer Tikka Pizza", "Masala Fries", "Chilli Garlic Wings"],
  },
];

const reasons = [
  {
    title: "Visually tempting food",
    description:
      "Customers decide faster when the dishes look rich, hot, and genuinely satisfying from the first glance.",
  },
  {
    title: "Clear menu confidence",
    description:
      "Real photos, realistic pricing, and prep-time transparency reduce hesitation and make ordering feel easy.",
  },
  {
    title: "Local flavor positioning",
    description:
      "The menu feels rooted in what Patan foodies already crave instead of looking like a generic fast-food list.",
  },
];

const visitMoments = [
  {
    title: "Family meal stop",
    text: "Naan, biryani, and grills make group decisions easier when everyone wants something filling.",
  },
  {
    title: "College or office hunger",
    text: "Quick, familiar, flavor-packed dishes work for short breaks without making people wait too long.",
  },
  {
    title: "Evening foodie cravings",
    text: "Pizza momo, tandoori plates, and richer naan dishes create the kind of order people talk about later.",
  },
];

const testimonials = [
  {
    quote: "The kind of place where the food photos already make you confident before you order.",
    tag: "Placeholder review angle",
  },
  {
    quote: "Great for people who want proper flavor, easy pricing, and something more exciting than random snacks.",
    tag: "Local foodie angle",
  },
  {
    quote: "Strong signature dishes make this feel like a real destination instead of just another fast-food stop.",
    tag: "Authority angle",
  },
];

const faqItems = [
  {
    question: "What should a first-time customer order?",
    answer:
      "Start with one signature lane depending on mood: naan for comfort, biryani for a full meal, tandoori for smoky grill flavor, or pizza momo for a fun sharable bite.",
  },
  {
    question: "Is the menu suitable for families and groups?",
    answer:
      "Yes. The mix of breads, grills, rice dishes, and snack-style items makes it easier for groups with different cravings to order together.",
  },
  {
    question: "Will takeaway still feel worth it?",
    answer:
      "That is exactly why prep times and clear featured dishes matter. The site is designed to make takeaway decisions feel fast, confident, and appetite-driven.",
  },
  {
    question: "Why show real photos on the menu?",
    answer:
      "Because visual trust converts. When dishes look genuine and appetizing, customers are more likely to stop comparing and place the order.",
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex w-fit rounded-full border border-[var(--border)] bg-white/75 px-4 py-1.5 text-xs font-bold tracking-[0.24em] text-[var(--accent-deep)] uppercase shadow-sm">
      {children}
    </span>
  );
}

function PrimaryButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-deep))] px-6 py-3 text-sm font-bold text-white shadow-[0_18px_45px_rgba(196,72,25,0.34)] hover:-translate-y-0.5"
    >
      {children}
    </a>
  );
}

function SecondaryButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-full border border-white/20 bg-[#2e1812] px-6 py-3 text-sm font-bold text-white shadow-sm hover:-translate-y-0.5 hover:border-[var(--accent)]"
    >
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[rgba(20,10,8,0.92)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <div className="overflow-hidden rounded-2xl border border-white/12 bg-white shadow-[0_10px_24px_rgba(0,0,0,0.18)]">
              <Image
                src="/kantipur-eats-logo.png"
                alt="Kantipur Eats logo"
                width={56}
                height={56}
                className="h-14 w-14 object-cover"
                priority
              />
            </div>
            <div>
              <p className="font-display text-xl font-semibold text-white">
                Kantipur Eats
              </p>
              <p className="text-sm text-white/64">
                Bold local flavor for hungry Patan days
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-white/78 md:flex">
            <a href="#menu" className="hover:text-white">
              Menu
            </a>
            <a href="#why-us" className="hover:text-white">
              Why Us
            </a>
            <a href="#experience" className="hover:text-white">
              Experience
            </a>
            <a href="#faq" className="hover:text-white">
              FAQ
            </a>
          </nav>

          <div className="hidden md:block">
            <PrimaryButton href="https://wa.me/9779800000000?text=Hi%2C%20I%20want%20to%20order.">
              Order on WhatsApp
            </PrimaryButton>
          </div>
        </div>
      </header>

      <section
        id="top"
        className="relative isolate overflow-hidden bg-[#1b0d09]"
      >
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(196,72,25,0.42),rgba(28,11,7,0.86)_38%,rgba(14,7,5,0.98)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent,#fff8ef)]" />
        <div className="mx-auto grid min-h-[calc(100svh-88px)] max-w-7xl items-center gap-12 px-4 pb-24 pt-12 sm:px-6 lg:grid-cols-[0.98fr_1.02fr] lg:px-8 lg:pb-32 lg:pt-16">
          <div className="relative z-10 space-y-8">
            <SectionLabel>Signature dishes with real appetite appeal</SectionLabel>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-balance font-display text-5xl font-semibold leading-[1.04] text-white sm:text-6xl xl:text-7xl">
                Kantipur Eats
              </h1>
              <p className="max-w-2xl text-2xl font-semibold leading-8 text-[#ffd8a9] sm:text-3xl">
                Naan, biryani, tandoori chicken, pizza momo, and local fast-food cravings made easy to order.
              </p>
              <p className="max-w-2xl text-lg leading-8 text-white/82 sm:text-xl">
                Kantipur Eats brings together naan, keema naan, biryani, tandoori
                chicken, pizza momo, and fast local favorites in a warmer, more
                premium food brand experience built to convert hungry customers.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <PrimaryButton href="#menu">View Signature Menu</PrimaryButton>
              <SecondaryButton href="https://wa.me/9779800000000?text=Hi%2C%20I%20want%20to%20order.">
                Message on WhatsApp
              </SecondaryButton>
            </div>

            <div className="flex flex-wrap gap-3">
              {trustSignals.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/16 bg-black/24 px-4 py-2 text-sm font-semibold text-white shadow-sm backdrop-blur"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/14 bg-black/30 p-5 shadow-[0_12px_34px_rgba(0,0,0,0.22)] backdrop-blur"
                >
                  <p className="font-display text-3xl font-semibold text-[var(--saffron)]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/86">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <div className="grid gap-4 sm:grid-cols-[1.15fr_0.85fr]">
              <div className="overflow-hidden rounded-2xl border border-white/12 bg-white/8 shadow-[0_28px_80px_rgba(0,0,0,0.24)]">
                <div className="relative aspect-[4/5]">
                  <Image
                    src="/food-tandoori.jpg"
                    alt="Tandoori Chicken at Kantipur Eats"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(15,8,6,0.82))] p-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#ffd8a9]">
                      Featured plate
                    </p>
                    <p className="mt-2 font-display text-3xl font-semibold text-white">
                      Tandoori Chicken
                    </p>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-white/72">
                      Smoky grill color, visible char, and strong appetite appeal right
                      at first glance.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="overflow-hidden rounded-2xl border border-white/12 bg-white/8 shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src="/food-pizza-momo.jpg"
                      alt="Pizza Momo at Kantipur Eats"
                      fill
                      sizes="(max-width: 1024px) 100vw, 20vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl border border-white/12 bg-black/28 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.18)] backdrop-blur">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#ffd8a9]">
                    Best visual hooks
                  </p>
                  <div className="mt-4 space-y-3">
                    {["Signature breads", "Smoky grill plates", "Comforting biryani bowls"].map(
                      (item) => (
                        <div
                          key={item}
                          className="rounded-xl border border-white/10 bg-white/8 px-4 py-3 text-sm font-semibold text-white"
                        >
                          {item}
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-4">
            <SectionLabel>Brand vibe</SectionLabel>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
              A warmer, tastier, more genuine restaurant feel for local foodie customers.
            </h2>
            <p className="text-lg leading-8 text-[var(--muted)]">
              The site now leans into what actually converts for food brands:
              mouth-watering visuals, a simpler path to ordering, richer contrast, and
              a menu that looks like a place people genuinely want to visit.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {reasons.map((reason) => (
              <div
                key={reason.title}
                className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-[0_18px_38px_rgba(89,41,23,0.08)]"
              >
                <h3 className="font-display text-2xl font-semibold text-[var(--foreground)]">
                  {reason.title}
                </h3>
                <p className="mt-3 leading-7 text-[var(--muted)]">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="menu" className="bg-[linear-gradient(180deg,#fff8ef_0%,#fff1e3_100%)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <SectionLabel>Signature menu</SectionLabel>
              <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                Real food photos, clear pricing, and a menu layout built to trigger appetite.
              </h2>
              <p className="text-lg leading-8 text-[var(--muted)]">
                The featured dishes are presented like the stars they are, with real
                visuals, prep-time cues, and enough contrast to make customers stop,
                stare, and feel ready to order.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-white px-5 py-4 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent-deep)]">
                Best first-order route
              </p>
              <p className="mt-2 font-display text-2xl font-semibold text-[var(--foreground)]">
                Biryani for a meal, tandoori for drama, pizza momo for shareable fun.
              </p>
            </div>
          </div>

          <div className="mt-9 grid gap-6 xl:grid-cols-5 md:grid-cols-2">
            {signatureDishes.map((dish) => (
              <article
                key={dish.name}
                className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-[0_24px_50px_rgba(89,41,23,0.08)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 20vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,8,6,0.02),rgba(15,8,6,0.75))]" />
                  <div className="absolute left-4 right-4 top-4 flex items-start justify-between gap-3">
                    <span className="rounded-full bg-white/88 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-deep)] shadow-sm">
                      {dish.tag}
                    </span>
                    <span className="rounded-full bg-[rgba(20,10,8,0.76)] px-3 py-1 text-sm font-black text-white backdrop-blur">
                      {dish.price}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="font-display text-2xl font-semibold text-white">
                      {dish.name}
                    </p>
                    <p className="mt-1 text-sm text-white/74">{dish.flavor}</p>
                  </div>
                </div>

                <div className="space-y-4 p-5">
                  <p className="leading-7 text-[var(--muted)]">{dish.description}</p>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-xl bg-[var(--surface-soft)] px-4 py-3">
                      <p className="font-semibold text-[var(--foreground)]">Making time</p>
                      <p className="mt-1 text-[var(--muted)]">{dish.prepTime}</p>
                    </div>
                    <div className="rounded-xl bg-[var(--surface-soft)] px-4 py-3">
                      <p className="font-semibold text-[var(--foreground)]">Flavor note</p>
                      <p className="mt-1 text-[var(--muted)]">{dish.flavor}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-9 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-2xl border border-[var(--border)] bg-[#24120e] p-7 text-white shadow-[0_24px_60px_rgba(40,16,10,0.22)]">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#ffd7a8]">
                Menu structure that feels easier to buy from
              </p>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {menuCategories.map((category) => (
                  <div
                    key={category.title}
                    className="rounded-xl border border-white/10 bg-white/6 p-5"
                  >
                    <h3 className="font-display text-2xl font-semibold text-white">
                      {category.title}
                    </h3>
                    <div className="mt-4 space-y-2">
                      {category.items.map((item) => (
                        <p key={item} className="text-sm text-white/72">
                          {item}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-white p-7 shadow-[0_18px_40px_rgba(89,41,23,0.08)]">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-deep)]">
                Quick bite add-ons
              </p>
              <div className="mt-5 grid gap-3">
                {["Paneer Tikka Pizza - Rs. 480", "Chicken Seekh Roll - Rs. 240", "Masala Fries - Rs. 170", "Chilli Garlic Wings - Rs. 340"].map(
                  (item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-4 font-semibold text-[var(--foreground)]"
                    >
                      {item}
                    </div>
                  ),
                )}
              </div>
              <p className="mt-5 text-sm leading-6 text-[var(--muted)]">
                Photo sources for featured dishes use open-license food photography from{" "}
                <a
                  href="https://commons.wikimedia.org/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[var(--accent-deep)] hover:underline"
                >
                  Wikimedia Commons
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="why-us" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <SectionLabel>Why it feels more genuine</SectionLabel>
            <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Consistent colors, stronger section flow, and a layout that finally matches the brand.
            </h2>
            <p className="text-lg leading-8 text-[var(--muted)]">
              Instead of too many generic landing-page ideas competing at once, the site
              now guides customers from appetite to trust to action in a cleaner, more
              uniform rhythm.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {visitMoments.map((moment) => (
              <div
                key={moment.title}
                className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-[0_18px_40px_rgba(89,41,23,0.07)]"
              >
                <h3 className="font-display text-2xl font-semibold text-[var(--foreground)]">
                  {moment.title}
                </h3>
                <p className="mt-3 leading-7 text-[var(--muted)]">{moment.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="experience"
        className="bg-[linear-gradient(180deg,#2a140f_0%,#1a0d0a_100%)] py-20 text-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
            <div>
              <SectionLabel>Experience design</SectionLabel>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Built to make hungry people feel confident, excited, and ready to order.
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-white/72">
                This version uses contrast more intentionally, lets the food lead the
                experience, and keeps the calls to action close to the menu decisions
                that matter most.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  "Hero visuals create appetite instantly",
                  "Menu cards reduce friction with price + prep cues",
                  "Warm brand palette feels premium but approachable",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-white/10 bg-white/6 px-4 py-4 text-sm font-semibold text-white/88"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              {testimonials.map((item) => (
                <div
                  key={item.quote}
                  className="rounded-2xl border border-white/10 bg-white/6 p-6 shadow-[0_18px_38px_rgba(0,0,0,0.14)]"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#ffd7a8]">
                    {item.tag}
                  </p>
                  <p className="mt-4 font-display text-2xl font-semibold text-white">
                    &quot;{item.quote}&quot;
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Clear answers reduce hesitation and support conversion.
            </h2>
            <p className="text-lg leading-8 text-[var(--muted)]">
              The final section is designed to keep confidence high right before the
              customer decides whether to message, visit, or order.
            </p>
            <div className="rounded-2xl border border-[var(--border)] bg-[linear-gradient(135deg,#fbe0c0_0%,#fff5e7_100%)] p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-deep)]">
                Final nudge
              </p>
              <p className="mt-3 font-display text-3xl font-semibold text-[var(--foreground)]">
                Hungry customers convert faster when the food already feels real.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {faqItems.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-[var(--border)] bg-white p-5 shadow-sm"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-2xl font-semibold text-[var(--foreground)]">
                  <span>{item.question}</span>
                  <span className="text-[var(--accent-deep)] group-open:rotate-45">+</span>
                </summary>
                <p className="pt-4 leading-7 text-[var(--muted)]">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[linear-gradient(135deg,#26120d_0%,#4b2315_45%,#c44d1f_100%)] p-8 text-white shadow-[0_28px_70px_rgba(58,24,14,0.25)] lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.06fr_0.94fr] lg:items-center">
              <div>
                <SectionLabel>Ready to order?</SectionLabel>
                <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Make Kantipur Eats feel impossible to ignore and easy to buy from.
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-white/78">
                  The site now speaks more clearly to foodie customers with better
                  hierarchy, warmer branding, stronger dish presentation, and more
                  persuasive menu visuals.
                </p>
              </div>

              <div className="rounded-2xl border border-white/12 bg-white/10 p-6 backdrop-blur">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#ffd7a8]">
                  Primary actions
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <PrimaryButton href="#menu">View Signature Menu</PrimaryButton>
                  <SecondaryButton href="https://wa.me/9779800000000?text=Hi%2C%20I%20want%20to%20order.">
                    Message Us on WhatsApp
                  </SecondaryButton>
                </div>
                <p className="mt-4 text-sm leading-6 text-white/70">
                  Quick to browse. Easy to trust. Attractive enough to make the dishes
                  feel worth buying.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--border)] bg-white/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-[var(--muted)] sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>Kantipur Eats is built for real cravings, real dishes, and stronger food-first conversion.</p>
          <p>Next best upgrade: replace the current photo set with your own branded dish photography.</p>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[rgba(29,14,10,0.92)] p-3 shadow-[0_-12px_30px_rgba(0,0,0,0.18)] backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-md gap-3">
          <PrimaryButton href="#menu">View Menu</PrimaryButton>
          <SecondaryButton href="https://wa.me/9779800000000?text=Hi%2C%20I%20want%20to%20order.">
            WhatsApp
          </SecondaryButton>
        </div>
      </div>
    </main>
  );
}
