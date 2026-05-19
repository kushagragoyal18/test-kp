import React from "react";

const MOBILE_ASSETS = {
  hero: "/assets/mobile/main-hero.png",
  gifts: "/assets/mobile/second.png",
  giftBackground: "/assets/mobile/gift-background.png",
};

const gifts = [
  { number: "1", label: "Amazon gift card",        image: "/assets/amazon.png",  rotate: "-rotate-2", bgColor: "bg-mint-note" },
  { number: "2", label: "Boat headphones",          image: "/assets/boat.png",    rotate: "rotate-1",  bgColor: "bg-lavender-note" },
  { number: "3", label: "Zomato gift card",          image: "/assets/zomato.png",  rotate: "-rotate-1", bgColor: "bg-paper-note" },
  { number: "4", label: "Spotify premium",           image: "/assets/spotify.png", rotate: "rotate-2",  bgColor: "bg-blue-note" },
  { number: "5", label: "Khusar Phusar merch pack",  image: "/assets/merch.png",   rotate: "-rotate-1", bgColor: "bg-pink-note" },
];

export default function KhusarPhusarLandingMobile() {
  return (
    <main className="min-h-screen overflow-hidden bg-kp-cream font-body text-kp-charcoal">
      <section
        id="home"
        className="relative min-h-[640px] overflow-hidden bg-kp-cream bg-cover bg-[position:center_top] bg-no-repeat"
        style={{ backgroundImage: `url(${MOBILE_ASSETS.hero})` }}
      >
        <nav className="absolute left-0 right-0 top-0 z-20 flex items-start justify-between bg-transparent px-4 pt-4">
          <a href="#home" className="leading-none">
            <span className="block font-display text-3xl font-black tracking-tight">khusar</span>
            <span className="-mt-1 block font-display text-3xl font-black tracking-tight text-kp-pink">
              phusar
            </span>
            <span className="mt-1 inline-block -rotate-3 bg-kp-yellow px-2 py-1 font-display text-[9px] font-black uppercase shadow-cut">
              Baat khaas
            </span>
          </a>

          <a
            href="#waitlist"
            className="rounded-[14px] border-2 border-kp-charcoal bg-kp-charcoal px-4 py-3 font-display text-sm font-black text-white shadow-doodle outline outline-2 outline-offset-[-6px] outline-dashed outline-white/30"
          >
            Join
          </a>
        </nav>
        <span className="sr-only">Khusar Phusar mobile hero</span>
      </section>

      <section
        id="gift"
        className="relative overflow-hidden pb-12 pt-4"
      >
        <img
          src={MOBILE_ASSETS.gifts}
          alt="5 exciting gifts for 5 lucky winners"
          className="relative z-10 block w-full object-cover object-top"
        />
      </section>

      <section className="bg-kp-purple px-5 py-12 text-center text-white paper-grain">
        <h2 className="font-display text-4xl font-black uppercase leading-none">Follow us on Instagram</h2>
        <a
          href="https://www.instagram.com/khusarphusar.official"
          className="mx-auto mt-6 flex max-w-sm items-center justify-between gap-3 rounded-xl border-2 border-kp-pink bg-kp-cream px-4 py-4 text-kp-charcoal shadow-doodle"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-700 font-display text-sm font-black text-white">
            IG
          </span>
          <span className="min-w-0 flex-1 truncate text-left font-display text-lg font-black">
            @khusarphusar.official
          </span>
          <span className="text-3xl">&rarr;</span>
        </a>
      </section>

      <footer className="bg-kp-charcoal px-5 py-6 text-center font-display text-xs font-black uppercase text-white">
        <p>Made with &lt;3 for every desi heart</p>
        <p className="mt-3 text-2xl lowercase">
          khusar <span className="text-kp-pink">phusar</span>
        </p>
      </footer>
    </main>
  );
}
