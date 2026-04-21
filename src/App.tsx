import {
  Compass,
  Anchor,
  ScrollText,
  UploadCloud,
  Skull,
  Waves,
  Sparkles,
  ShieldCheck,
  Bot,
  Swords,
  Clock3,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";

type CountdownValue = {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
};

const EVENT_DATE = new Date("2026-04-21T19:38:21+05:30").getTime();

const timeline = [
  { date: "April 21", text: "Last Date for Registration (Extended till 7:38 PM)" },
  { date: "April 24", text: "Hackathon Day 1: Non-stop ideation and coding begins" },
  { date: "April 25", text: "Hackathon Day 2: Build, pitch, and final showdown" },
  { date: "April 25", text: "Grand Finale, Jury Evaluation, and Prize Ceremony" },
];

const statCards = [
  { label: "Hackathon Window", value: "24-25 Apr 2026", icon: Clock3 },
  { label: "Impact Domains", value: "4 Tracks", icon: Bot },
  { label: "Prize Pool", value: "INR 40,000", icon: Sparkles },
  { label: "Competition Mode", value: "High Stakes", icon: ShieldCheck },
];

const floatingSkulls = [
  { left: "5%", size: 62, speed: 230 },
  { left: "15%", size: 54, speed: 180 },
  { left: "27%", size: 50, speed: 150 },
  { left: "40%", size: 66, speed: 270 },
  { left: "54%", size: 58, speed: 210 },
  { left: "67%", size: 52, speed: 145 },
  { left: "80%", size: 68, speed: 290 },
  { left: "92%", size: 56, speed: 170 },
];

function FloatingSkull({
  left,
  size,
  speed,
  scrollY,
  opacity,
}: {
  left: string;
  size: number;
  speed: number;
  scrollY: MotionValue<number>;
  opacity: MotionValue<number>;
}) {
  const y = useTransform(scrollY, [0, 2000], [0, speed]);
  const rotate = useTransform(scrollY, [0, 2000], [0, 360]);
  return (
    <motion.div style={{ y, rotate, opacity, left }} className="absolute top-0">
      <Skull size={size} className="haunted-skull text-[#f5dca8]/85 drop-shadow-[0_0_16px_rgba(212,175,55,0.75)]" />
    </motion.div>
  );
}

function useCountdown(): { countdown: CountdownValue; isExpired: boolean } {
  const [countdown, setCountdown] = useState<CountdownValue>({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      const distance = Math.max(EVENT_DATE - now, 0);
      setIsExpired(now > EVENT_DATE);

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((distance / (1000 * 60)) % 60);
      const seconds = Math.floor((distance / 1000) % 60);

      setCountdown({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return { countdown, isExpired };
}

export default function App() {
  const { countdown, isExpired } = useCountdown();
  const submissionSectionRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const skullOpacity = useTransform(scrollY, [0, 200], [0, 0.8]);

  const scrollToSubmission = () => {
    submissionSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const revealFromSide = (index: number) => ({
    initial: { opacity: 0, x: index % 2 === 0 ? -72 : 72, y: 18 },
    whileInView: { opacity: 1, x: 0, y: 0 },
    viewport: { once: false, amount: 0.28 },
    transition: { duration: 0.65, ease: "easeOut" as const },
  });

  const pressTile = (event: PointerEvent<HTMLElement>) => {
    const tile = event.currentTarget;
    const rect = tile.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    tile.style.setProperty("--press-x", `${x}%`);
    tile.style.setProperty("--press-y", `${y}%`);
    tile.classList.add("tile-pressed");
  };

  const releaseTile = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.classList.remove("tile-pressed");
  };

  const tilePressHandlers = {
    onPointerDown: pressTile,
    onPointerUp: releaseTile,
    onPointerLeave: releaseTile,
    onPointerCancel: releaseTile,
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden text-[#F9EBC8] bg-[#01060D]">
      {/* Background Image Layer */}
      <motion.div
        className="fixed inset-0 z-[-20] bg-[url('/master-banner.png')] bg-cover bg-center bg-no-repeat"
        initial={{ scale: 1.15, filter: "brightness(0.1) saturate(0.2) contrast(1.2)" }}
        animate={{ scale: 1, filter: "brightness(0.9) saturate(1.1) contrast(1.05)" }}
        transition={{ duration: 3.5, ease: "easeOut", delay: 0.5 }}
      />

      {/* Dark Navy Background Doors Layer */}
      <motion.div
        className="fixed inset-y-0 left-0 bg-[#020B14] z-[-15] shadow-[20px_0_45px_rgba(0,0,0,1)] border-r-2 border-[#122841]/70"
        initial={{ right: "50%" }}
        animate={{ right: "100%" }}
        transition={{ duration: 2.2, ease: [0.3, 0.05, 0.1, 1], delay: 0.6 }}
      />
      <motion.div
        className="fixed inset-y-0 right-0 bg-[#020B14] z-[-15] shadow-[-20px_0_45px_rgba(0,0,0,1)] border-l-2 border-[#122841]/70"
        initial={{ left: "50%" }}
        animate={{ left: "100%" }}
        transition={{ duration: 2.2, ease: [0.3, 0.05, 0.1, 1], delay: 0.6 }}
      />

      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="bg-logo-left" aria-hidden="true" />
        <div className="bg-logo-right" aria-hidden="true" />
        <div className="bg-scene-wave-bands h-full w-full" aria-hidden="true" />
        <div className="blood-fog" aria-hidden="true" />
        <div className="lightning-effect" aria-hidden="true" />
      </div>

      <motion.div
        className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(136,95,198,0.25),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(212,175,55,0.22),transparent_40%)]"
        animate={{ opacity: [0.4, 0.9, 0.5], filter: ["blur(8px)", "blur(2px)", "blur(10px)"] }}
        transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(180deg,rgba(165,139,255,0.15),transparent_25%,rgba(3,6,13,0.7)_100%)]"
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, repeatDelay: 4.2 }}
      />
      <div className="storm-vignette pointer-events-none fixed inset-0 -z-10" />
      <div className="storm-waves pointer-events-none fixed inset-0 -z-10" />
      <div className="storm-fog pointer-events-none fixed inset-0 -z-10" />
      <motion.div
        className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(110deg,transparent_0%,rgba(228,238,255,0.85)_47%,transparent_56%)]"
        animate={{ opacity: [0, 0, 0.92, 0, 0, 0.75, 0] }}
        transition={{ duration: 7.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      <div className="pointer-events-none fixed inset-0 z-20">
        {floatingSkulls.map((skull) => (
          <FloatingSkull
            key={skull.left}
            left={skull.left}
            size={skull.size}
            speed={skull.speed}
            scrollY={scrollY}
            opacity={skullOpacity}
          />
        ))}
      </div>

      <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 px-3 py-4 sm:px-6 sm:py-8 relative z-10">

        <section className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-black/50 backdrop-blur-md p-4 shadow-[0_0_35px_rgba(212,175,55,0.12)] min-h-[400px] sm:p-8">
          {/* Topmost Kraken Window Background */}
          <div className="absolute inset-0 bg-[url('/master-banner.png')] bg-cover bg-center bg-no-repeat opacity-50 z-0 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(0,0,0,0.4),rgba(0,0,0,0.3),rgba(0,0,0,0.5))] z-0 mix-blend-multiply" />
          <div className="absolute -left-12 top-8 h-28 w-28 rounded-full bg-[#D4AF37]/20 blur-2xl z-0" />
          <div className="absolute -right-16 bottom-10 h-36 w-36 rounded-full bg-[#8663b4]/20 blur-3xl z-0" />


          <div className="relative z-10">
            <div className="mx-auto mb-6 w-fit rounded-full border border-[#d4af37]/60 bg-[#3b2a15]/75 px-5 py-1.5 text-center">
              <p className="haunted-subtitle horror-font text-xl tracking-wider sm:text-2xl">AI/ML x AI-Tronics Hub Collaborative Hackathon</p>
            </div>

            <h1 className="haunted-title horror-font text-center text-5xl leading-none sm:text-8xl">
              KRAKEN&apos;X
            </h1>
            <p className="haunted-subtitle horror-font mt-2 text-center text-2xl tracking-wider sm:text-4xl">24-25 APRIL 2K26</p>
            <p className="haunted-subtitle mx-auto mt-4 max-w-3xl text-center text-sm text-[#d9dfe4] sm:text-base">
              Kraken&apos;X 2026 is here. An electrifying AI/ML hackathon where ideas turn into impact through relentless innovation.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {Object.entries(countdown).map(([label, value]) => (
                <motion.div
                  key={label}
                  whileHover={{ y: -3, scale: 1.02 }}
                  className="hover-tile relative z-20 rounded-xl border border-[#D4AF37]/30 bg-[#010811]/60 backdrop-blur-lg p-3 text-center"
                >
                  <div className="text-2xl font-bold text-[#f8e9c9] sm:text-3xl">{value}</div>
                  <div className="haunted-mini mt-1 rounded-md px-2 py-0.5 text-[10px] uppercase tracking-[0.28em] text-[#d4af37]/90">{label}</div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: "0px 0px 28px rgba(212,175,55,0.78)" }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToSubmission}
                className="cursed-button hover-tile inline-flex items-center gap-2 rounded-xl border border-[#D4AF37] bg-[#112c35] px-5 py-3 text-sm font-semibold tracking-wide text-[#f5deb3]"
              >
                <Swords className="h-4 w-4" /> Enter The Arena
              </motion.button>
              {!isExpired ? (
                <a
                  href="https://forms.gle/dGqnaAGo6ggxgZNx6"
                  target="_blank"
                  rel="noreferrer"
                  className="hover-tile inline-flex items-center gap-2 rounded-xl border border-[#88a0ab] bg-[#0f2028]/80 px-5 py-3 text-sm font-semibold text-[#dbe7ea]"
                >
                  <Compass className="h-4 w-4" /> Register Now
                </a>
              ) : (
                <div className="rounded-xl border border-red-500/50 bg-red-900/20 px-5 py-3 text-sm font-bold text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                  Deadline exceeded, Registration closed
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((card, index) => (
            <motion.article
              key={card.label}
              {...revealFromSide(index)}
              whileHover={{ y: -5 }}
              {...tilePressHandlers}
              className="group hover-tile rounded-2xl border border-[#d4af37]/30 bg-black/60 backdrop-blur-md p-4 shadow-lg"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#020A12]/80 backdrop-blur-md">
                <card.icon className="h-5 w-5 text-[#D4AF37] group-hover:animate-pulse" />
              </div>
              <p className="haunted-mini w-fit rounded-md px-2 py-0.5 text-xs uppercase tracking-[0.18em] text-[#8db0be]">{card.label}</p>
              <p className="haunted-subtitle mt-2 w-fit rounded-md px-2 py-0.5 text-2xl font-extrabold text-[#f3dfb6]">{card.value}</p>
            </motion.article>
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.3fr,1fr]">
          <motion.article
            {...revealFromSide(0)}
            {...tilePressHandlers}
            className="hover-tile rounded-2xl border border-[#d4af37]/30 bg-black/60 backdrop-blur-lg p-6 text-[#f3dfb6] shadow-2xl"
          >
            <h2 className="haunted-heading horror-font text-3xl text-[#D4AF37]">Hackathon Guidelines</h2>
            <ul className="mt-4 space-y-3 text-sm sm:text-base">
              <li><strong>Event Window:</strong> 24-25 April, 2026.</li>
              <li><strong>Prize Pool:</strong> INR 40,000 with fierce national-level competition.</li>
              <li><strong>Mission:</strong> Build powerful real-world AI/ML solutions with measurable impact.</li>
              <li><strong>Final Call:</strong> Registration closes on 21st April (Extended).</li>
            </ul>
          </motion.article>

          <motion.article
            {...revealFromSide(1)}
            {...tilePressHandlers}
            className="hover-tile relative overflow-hidden rounded-2xl border border-[#6a5d3a]/50 bg-black/60 backdrop-blur-md p-6"
          >
            <div className="absolute inset-0 bg-[url('/master-banner.png')] bg-cover bg-center bg-no-repeat opacity-20 z-0" />
            <div className="absolute inset-0 bg-black/20 z-0" />
            <div className="relative z-10">
              <h2 className="haunted-heading horror-font flex items-center gap-2 text-3xl text-[#D4AF37]">
                <Waves className="h-6 w-6" /> Battlefront Domains
              </h2>
            <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl border border-[#6e8292]/40 bg-[#02050A]/70 backdrop-blur p-3">
                <p className="text-xs uppercase tracking-[0.2em] text-[#9ec1cf]">Track 01</p>
                <p className="mt-1 text-lg font-bold text-[#e6f0f5]">Agriculture</p>
              </div>
              <div className="rounded-xl border border-[#6e8292]/40 bg-[#02050A]/70 backdrop-blur p-3">
                <p className="text-xs uppercase tracking-[0.2em] text-[#9ec1cf]">Track 02</p>
                <p className="mt-1 text-lg font-bold text-[#ffffff]">Healthcare</p>
              </div>
              <div className="rounded-xl border border-[#6e8292]/40 bg-[#02050A]/70 backdrop-blur p-3">
                <p className="text-xs uppercase tracking-[0.2em] text-[#9ec1cf]">Track 03</p>
                <p className="mt-1 text-lg font-bold text-[#d7d5f9]">FinTech</p>
              </div>
              <div className="rounded-xl border border-[#6e8292]/40 bg-[#02050A]/70 backdrop-blur p-3">
                <p className="text-xs uppercase tracking-[0.2em] text-[#9ec1cf]">Track 04</p>
                <p className="mt-1 text-lg font-bold text-[#f0edd9]">Cybersecurity</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#d5dce0] font-semibold text-shadow-sm">
              In these waters, only the bold survive. Gather your crew, ideate hard, code harder, and build impact-first AI systems.
            </p>
          </div>
        </motion.article>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.2fr,0.8fr]">
          <motion.article
            {...revealFromSide(2)}
            {...tilePressHandlers}
            className="timeline-window hover-tile relative overflow-hidden rounded-2xl border border-[#6a5d3a]/50 bg-black/60 backdrop-blur-md p-6"
          >
            <div className="timeline-bg-motion pointer-events-none absolute inset-0" />
            <div className="timeline-bg-overlay pointer-events-none absolute inset-0" />
            <h2 className="haunted-heading horror-font flex items-center gap-2 text-3xl text-[#D4AF37]">
              <ScrollText className="h-6 w-6" /> Kraken&apos;X Timeline
            </h2>
            <div className="mt-5 space-y-4 border-l-2 border-[#d4af37]/60 pl-5">
              {timeline.map((item) => (
                <div key={item.date} className="hover-tile relative rounded-lg p-2">
                  <span className="absolute -left-[1.85rem] top-1 h-3 w-3 rounded-full border border-[#D4AF37] bg-[#0c3242]" />
                  <p className="haunted-mini w-fit rounded-md px-2 py-0.5 text-sm font-semibold text-[#f3dca0]">{item.date}</p>
                  <p className="haunted-subtitle mt-1 w-fit rounded-md px-2 py-0.5 text-sm text-[#dfd8cb]">{item.text}</p>
                </div>
              ))}
            </div>
          </motion.article>

          <motion.article
            {...revealFromSide(3)}
            {...tilePressHandlers}
            className="registration-window hover-tile relative overflow-hidden rounded-2xl border border-[#8f7b46]/50 bg-black/60 backdrop-blur-md p-6"
          >
            <div className="registration-wind pointer-events-none absolute inset-0" />
            <div className="registration-waves pointer-events-none absolute inset-x-0 bottom-0 h-24" />
            <div className="ship ship-one pointer-events-none absolute bottom-8 left-8" />
            <div className="ship ship-two pointer-events-none absolute bottom-12 right-10" />

            <h2 className="haunted-heading horror-font relative z-10 flex items-center gap-2 text-3xl text-[#d9ba67]">
              <Clock3 className="h-6 w-6" /> Registration
            </h2>
            <div className="radar-ring relative z-10 mt-4">
              <div className="radar-dot" />
            </div>
            <p className="relative z-10 mt-4 text-sm text-[#d6d6cb]">
              Registration deadline pulse: <strong>21st April</strong>. Not all treasure is gold, sometimes it is the impact you create.
            </p>
            {!isExpired ? (
              <a
                href="https://forms.gle/dGqnaAGo6ggxgZNx6"
                target="_blank"
                rel="noreferrer"
                className="hover-tile relative z-10 mt-4 inline-flex items-center gap-2 rounded-lg border border-[#d4af37] bg-[#153443] px-4 py-2 text-sm font-semibold text-[#f7e4b8]"
              >
                <Anchor className="h-4 w-4" /> Open Registration Form
              </a>
            ) : (
              <p className="relative z-10 mt-4 text-sm font-bold text-red-500">
                Sorry, the deadline is exceeded, forms closed
              </p>
            )}
          </motion.article>
        </section>

        <motion.section
          ref={submissionSectionRef}
          {...revealFromSide(4)}
          {...tilePressHandlers}
          className="hover-tile rounded-3xl border border-[#D4AF37]/50 bg-[linear-gradient(120deg,rgba(0,10,20,0.65),rgba(0,0,0,0.75))] backdrop-blur-md p-6 sm:p-8 text-center"
        >
          <h2 className="haunted-heading horror-font text-3xl sm:text-4xl text-[#D4AF37]">PPT DECK SUBMISSION WINDOW</h2>
          <p className="mt-3 text-sm text-[#cfd4d8]">Step into non-stop ideation, coding, and innovation. Submission decks unlock after registration closes.</p>

          {!isExpired ? (
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSfWqhrs5W6mwMXNLxwwDOahMMvKdaaqz1Qn_-oOu-izJl_Hmg/viewform?usp=publish-editor"
              target="_blank"
              rel="noreferrer"
              className="cursed-button hover-tile mx-auto mt-8 flex w-max items-center gap-3 rounded-xl border border-[#D4AF37] bg-[#143544] px-8 py-4 text-lg font-bold text-[#f6e7c5] transition-all hover:scale-105 hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]"
              title="Navigate to secure Google Form Upload"
            >
              <UploadCloud className="h-6 w-6" /> Submit Your Pitch Deck
            </a>
          ) : (
            <div className="mx-auto mt-8 w-fit rounded-xl border-2 border-red-600/50 bg-red-950/40 p-6 shadow-[0_0_25px_rgba(220,38,38,0.4)]">
              <p className="horror-font text-2xl text-red-500">Sorry, the deadline is exceeded, forms closed</p>
              <p className="mt-2 text-xs text-red-400/80">The Kraken's Vault has been sealed for this season.</p>
            </div>
          )}
          {!isExpired && (
            <p className="mt-4 text-xs text-[#a2b2bc]">*(Clicking this will carefully transport you to the secure Google Form where your files are sealed directly into the Kraken's Vault)*</p>
          )}
        </motion.section>

        <footer className="pb-3 text-center text-xs tracking-[0.18em] text-[#9eb0b7]">
          <p className="inline-flex items-center gap-2">
            <Anchor className="h-3.5 w-3.5 text-[#d4af37]" />
            JIIT AIML & AITRONICS HUB | KRAKEN&apos;X HACKATHON
          </p>
        </footer>
      </main>
    </div>
  );
}
