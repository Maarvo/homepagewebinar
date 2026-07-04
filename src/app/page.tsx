import Image from "next/image";
import { Languages, Cog, BookOpenCheck, MessagesSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Languages,
    title: "Mehrsprachige Kommunikation strukturieren",
    description:
      "Mehrsprachige Kommunikation mit KI strukturiert und skalierbar gestalten.",
  },
  {
    icon: Cog,
    title: "Qualitätssicherung & Workflows",
    description:
      "Qualitätssicherung und Workflows methodisch aufbauen und optimieren.",
  },
  {
    icon: BookOpenCheck,
    title: "Terminologie pflegen",
    description:
      "Terminologie systematisch erfassen, aufbauen und haltbar pflegen.",
  },
  {
    icon: MessagesSquare,
    title: "Praxisnahe Beratung",
    description:
      "Praxisnahe Beratung – von der Konzeption bis zur Umsetzung.",
  },
];

const lernpunkte = [
  "wie du mehrsprachige Produkttexte, Anzeigen und Kundenkommunikation mit KI effizient erstellst, ohne an Qualität zu verlieren",
  "wie du Terminologie für deine Marken- und Produktsprache aufbaust und konsistent hältst",
  "wie du KI-Ergebnisse schnell und zuverlässig prüfst, bevor sie live gehen",
];

const navLinks = [
  { href: "#modell", label: "Das Modell" },
  { href: "#webinar", label: "Webinar" },
  { href: "#anmeldung", label: "Anmeldung" },
];

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      {/* Nav */}
      <header className="bg-background">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Image
            src="/arvotext-logo.png"
            alt="Arvotext"
            width={120}
            height={48}
            className="h-auto w-[100px]"
            priority
          />
          <nav className="flex gap-6">
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="text-sm font-bold tracking-wide text-foreground uppercase hover:text-arvo-magenta"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-arvo-magenta text-white">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24 lg:flex lg:min-h-[600px] lg:items-center">
            <div className="max-w-lg">
              <h1 className="text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">
                SPRACHE TRIFFT
                <br />
                <span className="whitespace-nowrap">KI-EXPERTISE</span>
              </h1>
              <p className="mt-6 text-2xl font-bold">HI + AI + QA</p>
              <p className="mt-2 text-lg text-white/90">
                Für präzise Inhalte und professionelle KI-Qualität
              </p>
              <Button
                size="lg"
                className="mt-8 h-auto rounded-full bg-white px-8 py-3 text-base text-arvo-magenta hover:bg-white/90"
                render={<a href="#anmeldung" />}
                nativeButton={false}
              >
                Jetzt zum Webinar anmelden
              </Button>
            </div>

            {/* Stacked image für Mobile/Tablet, unterhalb des Textes */}
            <div className="relative mx-auto mt-10 aspect-[4/3] w-full max-w-md lg:hidden">
              <Image
                src="/flower-robot.png"
                alt="KI-Roboter mit Blumenkranz, Symbol für HI + AI + QA"
                fill
                className="object-contain object-bottom"
                sizes="90vw"
                priority
              />
            </div>
          </div>

          {/* Große Version, bündig zur unteren Kante, nur Desktop (ab lg) */}
          <div className="pointer-events-none absolute right-0 bottom-0 hidden h-full w-[45%] max-w-[520px] lg:block">
            <Image
              src="/flower-robot.png"
              alt=""
              aria-hidden="true"
              fill
              className="object-contain object-bottom"
              sizes="45vw"
            />
          </div>
        </section>

        {/* Modell + Leistungen */}
        <section id="modell" className="bg-foreground py-16 text-white sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid items-center gap-10 md:grid-cols-2">
              <div className="relative order-1 aspect-square overflow-hidden rounded-2xl bg-white/5">
                <Image
                  src="/collage-robot.png"
                  alt="Roboter aus einer Collage KI-generierter Bildfragmente"
                  fill
                  className="object-contain p-4"
                  sizes="(min-width: 768px) 484px, 90vw"
                />
              </div>
              <div className="order-2">
                <h2 className="text-2xl font-extrabold sm:text-3xl">
                  KI UND MEHRSPRACHIGE KOMMUNIKATION
                </h2>
                <div className="mt-6 space-y-4 leading-relaxed text-white/90">
                  <p>
                    <strong>HI</strong> (Human Intelligence) liefert
                    sprachliches und kulturelles Urteilsvermögen.{" "}
                    <strong>AI</strong> sorgt mit strukturierten Prozessen für
                    Effizienz. <strong>QA</strong> garantiert durch
                    konsequente Qualitätssicherung, dass das zielsprachliche
                    Ergebnis so präzise ist wie der Ausgangstext.
                  </p>
                  <p>
                    Das Nutzenversprechen: Inhalte, die nicht nur Wort für
                    Wort übersetzt sind, sondern die Empfänger wirklich
                    erreichen.
                  </p>
                </div>
              </div>
            </div>

            {/* Leistungen als Akzent-Karte */}
            <div className="mt-16 rounded-3xl bg-arvo-yellow px-8 py-10 text-foreground sm:px-12 sm:py-12">
              <h3 className="text-xl font-extrabold sm:text-2xl">
                So sieht die Zusammenarbeit aus
              </h3>
              <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {features.map(({ icon: Icon, title, description }) => (
                  <div key={title}>
                    <Icon className="size-6" strokeWidth={2} />
                    <h4 className="mt-3 font-bold">{title}</h4>
                    <p className="mt-2 text-sm text-foreground/80">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Warum / Für wen / Wie */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-3">
            <div className="rounded-3xl bg-arvo-magenta p-8 text-white">
              <h3 className="text-xl font-extrabold">WARUM?</h3>
              <p className="mt-4 leading-relaxed text-white/90">
                Reine KI-Übersetzung wirkt schnell generisch und birgt
                Risiken. Das HI + AI + QA-Modell verbindet menschliches
                Urteilsvermögen, effiziente KI-Prozesse und konsequente
                Qualitätssicherung – für Inhalte, die wirklich ankommen.
              </p>
            </div>
            <div className="rounded-3xl bg-arvo-magenta p-8 text-white">
              <h3 className="text-xl font-extrabold">FÜR WEN?</h3>
              <p className="mt-4 leading-relaxed text-white/90">
                Für Selbstständige im Online-Handel, die international
                verkaufen und ihr mehrsprachiges Marketing mit KI
                professionalisieren wollen – auch ohne eigene
                Übersetzungsabteilung im Haus.
              </p>
            </div>
            <div className="rounded-3xl bg-arvo-magenta p-8 text-white">
              <h3 className="text-xl font-extrabold">WIE?</h3>
              <p className="mt-4 leading-relaxed text-white/90">
                Im KI-Fachwebinar zeige ich dir Schritt für Schritt, wie du
                mehrsprachige Inhalte erstellst, Terminologie aufbaust und
                KI-Ergebnisse zuverlässig prüfst, bevor sie live gehen.
              </p>
            </div>
          </div>
        </section>

        {/* Angebot */}
        <section id="webinar" className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
          <div className="grid gap-10 md:grid-cols-[1fr_260px] md:items-start">
            <div>
              <span className="inline-block rounded-full bg-arvo-yellow/30 px-4 py-1 text-sm font-semibold">
                KI-Fachwebinar
              </span>
              <h2 className="mt-4 text-2xl font-extrabold text-arvo-magenta sm:text-3xl">
                Mehrsprachige Kommunikation für den internationalen Handel
              </h2>
              <div className="mt-6 space-y-4 leading-relaxed text-foreground/90">
                <p>
                  Du verkaufst international – aber jede neue Sprache bringt
                  neue Fragen mit sich: Wie übersetzt du deine Produkttexte
                  so, dass sie in der Zielsprache wirklich ankommen? Wie viel
                  KI ist sinnvoll, wie viel Prüfung notwendig?
                </p>
                <p>
                  In diesem Webinar zeige ich dir, wie du KI-gestützte
                  Übersetzung strukturiert und verantwortungsvoll in deinen
                  Marketing- und Verkaufsalltag einbaust – nach dem HI + AI +
                  QA-Modell: menschliche Sprachkompetenz, strukturierter
                  KI-Einsatz und systematische Qualitätssicherung.
                </p>
              </div>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-2xl">
              <Image
                src="/ai-metaverse.png"
                alt="Illustration einer KI-gestützten, vernetzten Welt"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 260px, 90vw"
              />
            </div>
          </div>

          <h3 className="mt-10 font-bold">Du lernst:</h3>
          <ul className="mt-4 space-y-3">
            {lernpunkte.map((punkt) => (
              <li key={punkt} className="flex gap-3">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-arvo-magenta" />
                <span className="text-foreground/90">{punkt}</span>
              </li>
            ))}
          </ul>

          <p className="mt-8 leading-relaxed text-foreground/90">
            Danach hast du einen klaren Rahmen, mit dem du selbst einschätzen
            kannst, wann KI-generierte Inhalte für deinen internationalen
            Markt passen – und wann sie noch geprüft werden müssen.
          </p>
        </section>

        {/* Abschluss-CTA */}
        <section
          id="anmeldung"
          className="mx-auto max-w-5xl px-6 py-16 sm:py-24"
        >
          <div className="grid items-center gap-10 md:grid-cols-[220px_1fr]">
            <div className="relative mx-auto aspect-square w-full max-w-[220px] overflow-hidden rounded-2xl">
              <Image
                src="/glass-robo.png"
                alt="Bunte Glasmosaik-Illustration eines Roboterkopfs"
                fill
                className="object-cover"
                sizes="220px"
              />
            </div>
            <div className="flex flex-col items-center text-center md:items-start md:text-left">
              <h2 className="text-2xl font-extrabold text-arvo-magenta sm:text-3xl">
                Bereit, deine internationale Kommunikation auf ein neues
                Level zu bringen?
              </h2>
              <p className="mt-4 max-w-xl text-lg text-foreground/80">
                Melde dich jetzt für das KI-Fachwebinar an und lerne, wie du
                mehrsprachige Inhalte mit KI effizient und verlässlich
                gestaltest.
              </p>
              <Button
                size="lg"
                className="mt-8 h-auto rounded-full bg-arvo-magenta px-8 py-3 text-base text-white hover:bg-arvo-magenta/90"
                render={<a href="#anmeldung" />}
                nativeButton={false}
              >
                Jetzt zum Webinar anmelden
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-6xl px-6 py-8 text-sm text-foreground/60">
        <p>&copy; {new Date().getFullYear()} Arvotext — Maarit Arvola</p>
      </footer>
    </div>
  );
}
