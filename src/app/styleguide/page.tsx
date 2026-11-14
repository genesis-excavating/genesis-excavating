import { Logo, LogoMark } from "@/components/media/Logo";

/**
 * Throwaway page. Exists so the palette, type scale and logo treatments can be
 * judged on screen before any real layout is built on top of them. Delete
 * before launch.
 */

const TOKENS = [
  { name: "soil-deep", value: "#221E1A", note: "loam — the site's ground" },
  { name: "soil-mid", value: "#4A3F35", note: "subsoil — alternate bands" },
  { name: "aggregate", value: "#8C8781", note: "crushed rock — secondary text" },
  { name: "chalk", value: "#E8E4DC", note: "survey chalk — light surface" },
  { name: "orange", value: "#F17D04", note: "logo accent — four uses only" },
  { name: "iron", value: "#B4451F", note: "oxide — hover/pressed on orange" },
];

export default function StyleguidePage() {
  return (
    <main className="px-6 py-16 md:px-12">
      <h1 className="type-display text-4xl">Styleguide</h1>
      <p className="type-body measure mt-4 text-aggregate">
        Reference only. Not a public route.
      </p>

      {/* Palette --------------------------------------------------------- */}
      <section className="mt-16">
        <h2 className="type-figure text-sm text-aggregate">PALETTE</h2>
        <div className="mt-4 grid gap-px bg-soil-mid sm:grid-cols-2 lg:grid-cols-3">
          {TOKENS.map((t) => (
            <div key={t.name} className="bg-soil-deep p-5">
              <div
                className="h-20 w-full ring-1 ring-aggregate/30"
                style={{ backgroundColor: t.value }}
              />
              <p className="type-figure mt-3 text-sm">{t.name}</p>
              <p className="type-figure text-xs text-aggregate">{t.value}</p>
              <p className="type-body mt-1 text-xs text-aggregate">{t.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Type ------------------------------------------------------------ */}
      <section className="mt-16">
        <h2 className="type-figure text-sm text-aggregate">
          TYPE — ONE VARIABLE FAMILY, THREE ROLES
        </h2>

        <div className="mt-6 space-y-6">
          <div>
            <p className="type-figure text-xs text-aggregate">
              display · wdth 125 · wght 800
            </p>
            <p className="type-display text-6xl">Excavation</p>
            <p className="type-display text-4xl">Demolition &amp; site prep</p>
            <p className="type-display text-2xl">Seattle to Olympia</p>
          </div>

          <div>
            <p className="type-figure text-xs text-aggregate">
              body · wdth 100 · wght 400
            </p>
            <p className="type-body measure mt-1">
              We clear the site, take the structure down, haul it off, and leave
              ground the next trade can build on. Most of our work is along I-5
              between Everett and Olympia.
            </p>
          </div>

          <div>
            <p className="type-figure text-xs text-aggregate">
              figures · wdth 75 · wght 600 · tabular
            </p>
            <p className="type-figure text-3xl">12 ft cut · 480 cu yd</p>
            <p className="type-figure text-3xl">0123456789</p>
          </div>
        </div>
      </section>

      {/* Logo ------------------------------------------------------------ */}
      <section className="mt-16">
        <h2 className="type-figure text-sm text-aggregate">
          LOGO — RECOLOURED PER SURFACE
        </h2>
        <div className="mt-4 grid gap-px bg-soil-mid md:grid-cols-2">
          <div className="bg-soil-deep p-10">
            <Logo surface="dark" className="w-64" />
            <Logo surface="dark" tagline className="mt-8 w-64" />
            <div className="mt-8 flex items-center gap-4">
              <LogoMark surface="dark" className="w-12" />
              <LogoMark surface="dark" className="w-8" />
            </div>
            <p className="type-body mt-6 text-xs text-aggregate">
              On soil-deep. A full-black lockup would be invisible here. The
              strap line is opt-in — it needs this much width to set legibly.
            </p>
          </div>
          <div className="bg-chalk p-10 text-soil-deep">
            <Logo surface="light" className="w-64" />
            <Logo surface="light" tagline className="mt-8 w-64" />
            <div className="mt-8 flex items-center gap-4">
              <LogoMark surface="light" className="w-12" />
              <LogoMark surface="light" className="w-8" />
            </div>
            <p className="type-body mt-6 text-xs text-soil-mid">
              On chalk. Ink and rock go black, notch goes to the surface tone.
            </p>
          </div>
        </div>
      </section>

      {/* Cut edge -------------------------------------------------------- */}
      <section className="mt-16">
        <h2 className="type-figure text-sm text-aggregate">
          CUT EDGE + ORANGE LINE
        </h2>
        <div className="mt-4">
          <div className="relative h-40 bg-soil-mid"><div className="contour absolute inset-0" /></div>
          <div className="stratum-cut relative bg-chalk">
            <svg
              className="absolute inset-x-0 top-0 text-orange"
              style={{ height: "var(--cut)" }}
              viewBox="0 0 100 10"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                x1="0"
                y1="10"
                x2="100"
                y2="0"
                stroke="currentColor"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <div className="px-6 pb-16" style={{ paddingTop: "calc(var(--cut) + 3rem)" }}>
              <p className="type-body text-soil-deep">
                Shallow diagonal, same direction on every section.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
