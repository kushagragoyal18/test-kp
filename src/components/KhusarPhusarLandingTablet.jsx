import React from "react";

const TABLET_ASSETS = {
  hero: "/assets/tablet/main-hero.png",
  gifts: "/assets/tablet/second.png",
  giftBackground: "/assets/tablet/gift-background.png",
};

const navItems = ["Home", "About", "How it works", "Gift", "FAQ"];

const gifts = [
  {
    number: "1",
    label: "Amazon gift card",
    image: "/assets/amazon.png",
    rotate: "-rotate-2",
    bgColor: "bg-mint-note",
  },
  {
    number: "2",
    label: "Boat headphones",
    image: "/assets/boat.png",
    rotate: "rotate-1",
    bgColor: "bg-lavender-note",
  },
  {
    number: "3",
    label: "Zomato gift card",
    image: "/assets/zomato.png",
    rotate: "-rotate-1",
    bgColor: "bg-paper-note",
  },
  {
    number: "4",
    label: "Spotify premium",
    image: "/assets/spotify.png",
    rotate: "rotate-2",
    bgColor: "bg-blue-note",
  },
  {
    number: "5",
    label: "Khusar Phusar merch pack",
    image: "/assets/merch.png",
    rotate: "-rotate-1",
    bgColor: "bg-pink-note",
  },
];

export default function KhusarPhusarLandingTablet() {
  return (
    <main className="min-h-screen overflow-hidden bg-kp-cream font-body text-kp-charcoal">
      <section
        id="home"
        className="relative min-h-[760px] overflow-hidden bg-kp-cream bg-cover bg-[position:center_top] bg-no-repeat"
        style={{ backgroundImage: `url(${TABLET_ASSETS.hero})` }}
      >
        <nav className="absolute left-0 right-0 top-0 z-20 mx-auto flex w-full max-w-5xl items-start justify-between gap-4 bg-transparent px-6 pt-5">
          <a href="#home" className="shrink-0 leading-none">
            <span className="block font-display text-4xl font-black tracking-tight">khusar</span>
            <span className="-mt-2 block font-display text-4xl font-black tracking-tight text-kp-pink">
              phusar
            </span>
            <span className="mt-2 inline-block -rotate-3 bg-kp-yellow px-3 py-1 font-display text-[10px] font-black uppercase shadow-cut">
              Baat khaas, pehchaan nahi
            </span>
          </a>

          <div className="flex items-center gap-5 pt-5 font-display text-base font-black">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} className="hover:text-kp-pink">
                {item}
              </a>
            ))}
          </div>

          <a
            href="#waitlist"
            className="mt-1 rounded-[16px] border-2 border-kp-charcoal bg-kp-charcoal px-5 py-3 font-display text-base font-black text-white shadow-doodle outline outline-2 outline-offset-[-7px] outline-dashed outline-white/30"
          >
            Join Waitlist
          </a>
        </nav>
        <span className="sr-only">Khusar Phusar tablet hero</span>
      </section>

      <section
        id="gift"
        className="relative overflow-hidden pb-16 pt-4"
      >
        <img
          src={TABLET_ASSETS.gifts}
          alt="5 exciting gifts for 5 lucky winners"
          className="relative z-10 block w-full object-cover object-top"
        />
      </section>

      <section className="relative bg-kp-purple px-6 pb-14 pt-14 text-white paper-grain">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-5xl font-black uppercase leading-none">Follow us on Instagram</h2>
          <div className="mx-auto mt-5 inline-block -rotate-1 bg-kp-charcoal px-5 py-2 font-mono text-lg font-black uppercase shadow-doodle">
            More follows = more chances to win <span className="text-kp-pink">&lt;3</span>
          </div>
          <a
            href="https://www.instagram.com/khusarphusar.official"
            className="mx-auto mt-7 flex max-w-xl items-center justify-between gap-4 rounded-xl border-2 border-kp-pink bg-kp-cream px-5 py-4 text-kp-charcoal shadow-doodle"
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-700 font-display text-base font-black text-white">
              IG
            </span>
            <span className="min-w-0 flex-1 truncate text-left font-display text-2xl font-black">
              @khusarphusar.official
            </span>
            <span className="text-4xl">&rarr;</span>
          </a>
        </div>
      </section>

      <footer className="bg-kp-charcoal px-6 py-6 text-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-5 text-center font-display text-sm font-black uppercase">
          <p>Made with &lt;3 for every desi heart</p>
          <p className="text-3xl lowercase">
            khusar <span className="text-kp-pink">phusar</span>
          </p>
          <p className="normal-case">Copyright 2024 Khusar Phusar.</p>
        </div>
      </footer>
    </main>
  );
}
