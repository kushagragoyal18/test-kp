import React from "react";
import backgroundHero from "../assets/background-hero.png";
import KhusarPhusarLandingMobile from "./KhusarPhusarLandingMobile";
import KhusarPhusarLandingTablet from "./KhusarPhusarLandingTablet";

const ASSETS = {
  backgroundHero,
  mainHero: "/assets/main-hero.png",
  giftsHero: "/assets/second.png",
  giftBackground: "/assets/gift-background.png",
  wall: "/assets/brick-confession-wall.png",
  character: "/assets/graffti.png",
  hauzKhas: "/assets/hauz-khas-cutout.png",
  auto: "/assets/auto-rickshaw.png",
  amazon: "/assets/amazon-gift-card.png",
  headphones: "/assets/boat-headphones.png",
  zomato: "/assets/zomato-card.png",
  spotify: "/assets/spotify-logo.png",
  merch: "/assets/khusar-phusar-merch.png",
  polaroid: "/assets/instagram-polaroid.png",
  monument: "/assets/college-monument.png",
};

const navItems = ["Home", "About", "How it works", "Gift", "FAQ"];

const stickyNotes = [
  {
    text: "He smiled\nat me today\nin class",
    className: "left-[10%] top-[26%] rotate-6 bg-kp-yellow",
  },
  {
    text: "I still\nmiss my\nex :/",
    className: "left-[43%] top-[30%] -rotate-2 bg-kp-pink text-black",
  },
  {
    text: "Hostel food\nis a crime\nbhai",
    className: "right-[5%] top-[37%] rotate-3 bg-sky-300",
  },
  {
    text: "Placed but\nkinda lost.",
    className: "left-[53%] bottom-[24%] rotate-5 bg-lime-300",
  },
  {
    text: "DU '26\nhere!",
    className: "right-[9%] bottom-[22%] -rotate-6 bg-kp-cream",
  },
];

const gifts = [
  {
    number: "1",
    label: "Amazon gift card",
    image: ASSETS.amazonCard,
    rotate: "-rotate-2",
    bgColor: "bg-mint-note",
  },
  {
    number: "2",
    label: "Boat headphones",
    image: ASSETS.boatCard,
    rotate: "rotate-1",
    bgColor: "bg-lavender-note",
  },
  {
    number: "3",
    label: "Zomato gift card",
    image: ASSETS.zomatoCard,
    rotate: "-rotate-1",
    bgColor: "bg-paper-note",
  },
  {
    number: "4",
    label: "Spotify premium",
    image: ASSETS.spotifyCard,
    rotate: "rotate-2",
    bgColor: "bg-blue-note",
  },
  {
    number: "5",
    label: "Khusar Phusar merch pack",
    image: ASSETS.merchCard,
    rotate: "-rotate-1",
    bgColor: "bg-pink-note",
  },
];

function Tape({ className = "" }) {
  return <span className={`absolute h-5 w-16 rotate-6 bg-kp-cream/65 shadow-sm ${className}`} />;
}

function Doodle({ children, className = "" }) {
  return (
    <span
      className={`pointer-events-none absolute font-hand text-3xl font-bold leading-none text-kp-charcoal ${className}`}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

function TornDivider({ color = "#FAD02C", position = "top" }) {
  const verticalClass = position === "top" ? "-top-[1px] rotate-180" : "-bottom-[1px]";

  return (
    <svg
      className={`absolute left-0 z-10 h-10 w-full ${verticalClass}`}
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        fill={color}
        d="M0 38 48 31 96 42 144 34 192 48 240 37 288 43 336 30 384 45 432 37 480 49 528 35 576 41 624 33 672 46 720 39 768 52 816 34 864 43 912 32 960 49 1008 37 1056 45 1104 31 1152 43 1200 36 1248 50 1296 33 1344 42 1392 30 1440 39V80H0Z"
      />
    </svg>
  );
}

export default function KhusarPhusarLanding() {
  return (
    <>
      <div className="block md:hidden">
        <KhusarPhusarLandingMobile />
      </div>
      <div className="hidden md:block lg:hidden">
        <KhusarPhusarLandingTablet />
      </div>
      <main className="hidden min-h-screen overflow-hidden bg-kp-cream font-body text-kp-charcoal lg:block">
        <section
          id="home"
          className="relative min-h-[560px] overflow-hidden bg-kp-cream bg-cover bg-[position:center_top] bg-no-repeat sm:min-h-[680px] lg:aspect-[3/2] lg:min-h-0"
          style={{ backgroundImage: `url(${ASSETS.mainHero})` }}
        >
          <nav className="absolute left-0 right-0 top-0 z-20 mx-auto flex w-full max-w-7xl items-start justify-between gap-5 bg-transparent px-4 pt-5 sm:px-6 lg:px-10">
            <a href="#home" className="group relative shrink-0 leading-none">
              <span className="block font-display text-[2.5rem] font-black tracking-tight sm:text-5xl">
                khusar
              </span>
              <span className="-mt-2 block font-display text-[2.5rem] font-black tracking-tight text-kp-pink sm:text-5xl">
                phusar
              </span>
              <span className="mt-2 inline-block -rotate-3 bg-kp-yellow px-3 py-1 font-display text-[11px] font-black uppercase shadow-cut">
                Baat khaas, pehchaan nahi
              </span>
            </a>

            <div className="hidden items-center gap-8 pt-5 font-display text-lg font-black md:flex">
              {navItems.map((item) => (
                <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} className="hover:text-kp-pink">
                  {item}
                </a>
              ))}
            </div>

            <a
              href="#waitlist"
              className="relative mt-1 hidden rounded-[18px] border-2 border-kp-charcoal bg-kp-charcoal px-7 py-4 font-display text-lg font-black text-white shadow-doodle outline outline-2 outline-offset-[-7px] outline-dashed outline-white/30 transition hover:-translate-y-0.5 lg:inline-flex"
            >
              Join Waitlist
              <span className="absolute -right-11 top-4 font-hand text-4xl text-kp-yellow">&larr;</span>
              <span className="absolute -bottom-3 left-8 h-1.5 w-28 -rotate-3 bg-kp-pink" />
            </a>
          </nav>
          <span className="sr-only">Khusar Phusar landing hero</span>
        </section>

        <section id="gift" className="relative w-full">
          <img
            src="/assets/second.png"
            alt="5 exciting gifts for 5 lucky winners"
            className="block w-full object-cover object-top"
          />
        </section>

        <section id="instagram" className="relative w-full">
          <img
            src="/assets/insta.png"
            alt="Follow us on Instagram"
            className="block w-full object-cover object-top"
          />
          {/* Transparent clickable overlay over the @kro_khusarphusar button */}
          <a
            href="https://www.instagram.com/kro_khusarphusar/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow @kro_khusarphusar on Instagram"
            style={{
              position: "absolute",
              left: "8%",
              right: "8%",
              top: "15%",
              bottom: "15%",
              cursor: "pointer",
              borderRadius: "16px",
            }}
          />
        </section>






      </main>
    </>
  );
}
