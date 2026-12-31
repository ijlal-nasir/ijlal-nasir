import Image from "next/image";
import type { ReactNode } from "react";

import { CopyEmail } from "@/components/copy-email";
import { Terminal } from "@/components/terminal";
import { Terrain } from "@/components/terrain";
import { TopBar } from "@/components/top-bar";

const EMAIL = "contact@ijlal.dev";
const LINKEDIN = "https://www.linkedin.com/in/ijlalnasir/";
const GITHUB = "https://github.com/ijlal-nasir";

/** Newest first. Two branches: the day job, and my own products. */
const launches = [
  { where: "Fluffaboo", what: "First game, on its way to the App Store and Google Play.", when: "Now" },
  { where: "Liftpane", what: "Opened the waitlist.", when: "Dec 2026" },
  { where: "Postpane", what: "Went live.", when: "Oct 2026" },
];

const jobs = [
  {
    where: "Ve2Max, through Cloud Primero",
    role: "Technical lead",
    when: "2024 to now",
    what: "I lead architecture and delivery for a studio that takes new products from idea to launch, mostly in sports tech. That has included the app and cloud for Freshbed, a smart bed, and Arrowline, a logistics platform.",
  },
  {
    where: "BumpUp Solutions",
    role: "Technical lead",
    when: "2022 to 2024",
    what: "Led projects from planning to release in healthcare, e-commerce, fleet management and connected devices.",
  },
  {
    where: "Uncommon Goods",
    role: "Web developer, contract",
    when: "2023",
    what: "Built Angular interfaces for the online shop, ran A/B tests, and made it easier to use with a screen reader.",
  },
  {
    where: "Rare Sense",
    role: "Senior full-stack developer",
    when: "2021 to 2022",
    what: "Next.js front end and APIs, payments, and smart contracts for an NFT marketplace on Stacks and Ethereum.",
  },
  {
    where: "Encoder Squad and Flair",
    role: "Full-stack developer",
    when: "2020 to 2021",
    what: "React and Laravel products, including the order system and website for a delivery company.",
  },
];

const help = [
  { code: "idea", gives: "product", text: "A product from nothing: architecture, build and launch, with one person who can explain every decision." },
  { code: "design", gives: "mobileApp", text: "React Native apps for iPhone and Android, all the way through to the App Store and Google Play." },
  { code: "chore", gives: "aiFeature", text: "AI that writes, designs or sorts, built into the product people already use." },
  { code: "team", gives: "steadyReleases", text: "A lead for your developers: code review, clear priorities and releases that keep coming." },
];

const h2 = "font-mono text-balance text-[clamp(1.7rem,4.3vw,3.4rem)] font-semibold leading-[1.15] tracking-[-0.055em]";
const wrap = "mx-auto max-w-[84rem] px-4 md:px-8";

function Panel({ file, status, art, children, wide = false }: { file: string; status: string; art: ReactNode; children: ReactNode; wide?: boolean }) {
  return (
    <article className={`flex flex-col overflow-hidden rounded-2xl border border-line bg-panel ${wide ? "lg:col-span-2" : ""}`}>
      <header className="flex justify-between gap-4 border-b border-line px-5 py-3 font-mono text-[13px] text-soft">
        <span>{file}</span>
        <span className="text-warm">{status}</span>
      </header>
      <div className={`flex flex-1 flex-col ${wide ? "lg:flex-row-reverse" : ""}`}>
        {art}
        <div className={`flex flex-1 flex-col items-start p-6 md:p-9 ${wide ? "lg:justify-center lg:p-12" : ""}`}>{children}</div>
      </div>
    </article>
  );
}

const Go = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="mt-7 inline-flex min-h-12 items-center rounded-lg bg-key px-6 font-mono text-sm font-semibold text-on-key transition-opacity hover:opacity-85">
    {children}
  </a>
);

const title = "text-balance text-3xl font-bold leading-[1.08] tracking-[-0.03em] md:text-[2.6rem]";
const text = "mt-4 max-w-[34rem] text-lg leading-relaxed text-soft";

export default function Home() {
  return (
    <>
      <TopBar />
      <main>
        <section id="top" className="relative isolate overflow-hidden">
          <Terrain className="absolute inset-x-0 bottom-0 -z-10 h-[78%] w-full md:h-[88%]" />
          {/* Clears the lines from behind the words. */}
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_62%_68%_at_14%_36%,var(--ground)_55%,transparent)]" />
          <div className={`${wrap} pb-16 pt-12 md:pb-28 md:pt-16`}>
            <h1 className="font-mono text-[clamp(1.7rem,10.3vw,5rem)] font-bold leading-[1.06] tracking-[-0.085em] md:text-[clamp(4rem,8.3vw,7.6rem)]">
              <span className="block">Tech lead by day.</span>
              <span className="block text-key">Founder by night.</span>
            </h1>
            <div className="mt-8 grid items-end gap-10 md:mt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
              <div className="self-start">
                <p className="max-w-[33rem] text-xl font-medium leading-relaxed md:text-2xl md:leading-[1.5]">
                  I&apos;m Ijlal. I&apos;ve spent nine years building web and mobile products for other people. Now I build my own as well.
                </p>
                <Go href="#products">See what I build</Go>
              </div>
              <Terminal />
            </div>
          </div>
        </section>

        <section id="products" className="border-t border-line bg-ground py-20 md:py-32">
          <div className={wrap}>
            <h2 className={h2}>What I build after hours</h2>
            <p className="mt-5 max-w-[38rem] text-balance text-lg leading-relaxed text-soft md:text-xl">Three products so far. I design them, write them and run them myself.</p>

            <div className="mt-12 grid gap-4 md:mt-16 md:gap-6 lg:grid-cols-2">
              <Panel
                wide
                file="products/postpane"
                status="live"
                art={
                  <div className="grid grid-cols-3 gap-3 overflow-hidden bg-[#c8ff45] px-4 pt-8 sm:px-8 md:gap-5 lg:w-[54%] lg:grid-cols-2 lg:gap-6 lg:px-12">
                    {[
                      ["template-2", "A spa post in terracotta", "mt-8 lg:translate-y-14"],
                      ["mine-after", "A travel post about a day in Lisbon", ""],
                      ["template-4", "A yellow post about pitch deck mistakes", "mt-14 lg:hidden"],
                    ].map(([file, alt, drop]) => (
                      <Image key={file} src={`/products/${file}.webp`} alt={alt} width={800} height={1000} sizes="(min-width: 1024px) 300px, 32vw" className={`${drop} -mb-6 w-full self-end rounded-md md:-mb-10`} />
                    ))}
                  </div>
                }
              >
                <h3 className={title}>Postpane makes social posts in your brand, from one sentence.</h3>
                <p className={text}>AI helped me build faster than I could tell anyone about it. So I built the part I was missing: it designs the post, writes the caption and schedules it to every channel.</p>
                <Go href="https://www.postpane.com">Try Postpane free</Go>
              </Panel>

              <Panel
                file="products/liftpane"
                status="waitlist open"
                art={
                  <div aria-hidden className="flex h-72 items-center bg-[#ffb81f] px-6 md:px-12">
                    <div className="w-full space-y-3 rounded-xl bg-white p-5 text-[#131412]">
                      <div className="h-3 w-[82%] rounded-full bg-[#d9dcd6]" />
                      <div className="h-3 w-[64%] rounded-full bg-[#d9dcd6]" />
                      <div className="-mx-2 flex justify-between rounded-lg bg-[#131412] px-4 py-3 font-semibold text-white">
                        <span>Your page</span>
                        <span>Place 3</span>
                      </div>
                      <div className="h-3 w-[72%] rounded-full bg-[#d9dcd6]" />
                      <div className="h-3 w-[88%] rounded-full bg-[#d9dcd6]" />
                    </div>
                  </div>
                }
              >
                <h3 className={title}>Liftpane finds the one page worth fixing next.</h3>
                <p className={`${text} mb-auto`}>It reads your Google Search Console, tells you what to change, and shows later whether it worked.</p>
                <Go href="https://www.liftpane.com">Join the Liftpane waitlist</Go>
              </Panel>

              <Panel
                file="products/fluffaboo"
                status="coming soon"
                art={
                  <div className="flex h-72 items-end justify-center overflow-hidden bg-[#a9e0ff]">
                    <Image src="/products/bird.webp" alt="Fluffaboo's fluffy purple bird" width={900} height={900} sizes="300px" className="h-[92%] w-auto" />
                  </div>
                }
              >
                <h3 className={title}>Fluffaboo is a game where fluffy friends need your child&apos;s help.</h3>
                <p className={`${text} mb-auto`}>For ages 2 to 4. They ask out loud, your child taps, and colors, shapes and counting come along the way.</p>
                <Go href="https://stablesystem.co/fluffaboo">Meet Fluffaboo</Go>
              </Panel>
            </div>
          </div>
        </section>

        <section className="border-t border-line py-20 md:py-32">
          <div className={`${wrap} grid items-center gap-10 md:grid-cols-[auto_minmax(0,1fr)] md:gap-20`}>
            <Image src="/ijlal.webp" alt="Ijlal Nasir outdoors, with mountains behind him" width={308} height={308} className="size-40 rounded-full ring-1 ring-key ring-offset-8 ring-offset-ground md:size-56" />
            <div>
              <h2 className={h2}>The code was never the hard part.</h2>
              <div className="mt-6 max-w-[42rem] space-y-4 text-lg leading-relaxed text-soft md:text-xl md:leading-[1.65]">
                <p>AI made building so fast that shipping stopped being my bottleneck. Getting people to see the work became the wall. Postpane came out of that, and Liftpane followed.</p>
                <p>I live in Islamabad, work remotely with teams in Europe and the US, and hold a first-class BSc from the University of Hertfordshire.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="border-t border-line py-20 md:py-32">
          <div className={wrap}>
            <h2 className={h2}>Two branches, one career</h2>
            <p className="mt-5 max-w-[38rem] text-lg leading-relaxed text-soft md:text-xl">My day job runs down the main line. In 2026 my own products branched off it.</p>

            <ol className="mt-12 md:mt-16">
              {launches.map((item, i) => (
                <li key={item.where} className="grid grid-cols-[3.5rem_minmax(0,1fr)] md:grid-cols-[6rem_minmax(0,1fr)]">
                  <span aria-hidden className="relative">
                    {/* The main line starts beside the newest launch and runs on through the jobs. */}
                    <span className="absolute inset-y-0 left-[7px] w-0.5 bg-soft/60" />
                    <span className={`absolute left-[31px] w-0.5 bg-warm md:left-[47px] ${i ? "top-0" : "top-3"} bottom-0`} />
                    <span className="absolute left-[24px] top-2 size-4 rounded-full border-2 border-warm bg-ground md:left-[40px]" />
                  </span>
                  <div className="pb-8">
                    <h3 className="font-mono text-lg font-semibold tracking-[-0.04em] md:text-xl">{item.where}</h3>
                    <p className="mt-1 text-lg text-soft">
                      {item.when}. {item.what}
                    </p>
                  </div>
                </li>
              ))}
              <li aria-hidden className="grid h-12 grid-cols-[3.5rem_1fr] md:grid-cols-[6rem_1fr]">
                <span className="relative">
                  <span className="absolute inset-y-0 left-[7px] w-0.5 bg-soft/60" />
                  <svg viewBox="0 0 26 48" preserveAspectRatio="none" className="absolute left-[7px] top-0 h-12 w-[26px] text-warm md:w-[42px]">
                    <path d="M25 0C25 26 1 22 1 48" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                  </svg>
                </span>
              </li>
              {jobs.map((job, i) => (
                <li key={job.where} className="grid grid-cols-[3.5rem_minmax(0,1fr)] md:grid-cols-[6rem_minmax(0,1fr)]">
                  <span aria-hidden className="relative">
                    <span className={`absolute left-[7px] top-0 w-0.5 bg-soft/60 ${i === jobs.length - 1 ? "h-3" : "bottom-0"}`} />
                    <span className="absolute left-0 top-2 size-4 rounded-full border-2 border-key bg-ground" />
                  </span>
                  <div className="grid gap-x-12 gap-y-2 pb-11 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                    <div>
                      <h3 className="font-mono text-lg font-semibold tracking-[-0.04em] md:text-xl">{job.where}</h3>
                      <p className="mt-1 text-soft">
                        {job.role}, {job.when}
                      </p>
                    </div>
                    <p className="text-lg leading-relaxed">{job.what}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="max-w-[52rem] text-lg leading-relaxed text-soft">
              I also worked on the Snag-A-Slip app for booking boat slips, and on MarinaLife&apos;s web app. Most days I use TypeScript, React, Next.js, React Native, Node.js, Python and Postgres.
            </p>
          </div>
        </section>

        <section className="border-t border-line py-20 md:py-32">
          <div className={wrap}>
            <h2 className={h2}>Where I can help you</h2>
            <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:mt-16 md:grid-cols-2">
              {help.map((item) => (
                <div key={item.gives} className="bg-panel p-6 md:p-10">
                  <dt className="font-mono text-base font-semibold tracking-[-0.03em] md:text-xl">
                    <span className="text-soft">build(</span>
                    <span className="text-warm">{item.code}</span>
                    <span className="text-soft">): </span>
                    <span className="text-key">{item.gives}</span>
                  </dt>
                  <dd className="mt-4 max-w-[32rem] text-lg leading-relaxed">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer id="contact" className="border-t border-line py-20 md:py-32">
        <div className={wrap}>
          <h2 className={h2}>Tell me what you&apos;re building.</h2>
          <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-soft md:text-xl">A few lines are enough: what it is, where it stands, and when you need it.</p>
          <p className="mt-12 font-mono text-[clamp(1.05rem,5.2vw,3.6rem)] font-semibold tracking-[-0.07em]">
            <a href={`mailto:${EMAIL}`} className="text-key underline decoration-2 underline-offset-[0.25em] hover:decoration-4">
              {EMAIL}
            </a>
          </p>
          <div className="mt-8">
            <CopyEmail email={EMAIL} />
          </div>
          <div className="mt-20 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-7 font-mono text-sm">
            <a href={LINKEDIN} className="hover:text-key">
              LinkedIn
            </a>
            <a href={GITHUB} className="hover:text-key">
              GitHub
            </a>
            <span className="text-soft sm:ml-auto">Ijlal Nasir, Islamabad</span>
          </div>
        </div>
      </footer>
    </>
  );
}
