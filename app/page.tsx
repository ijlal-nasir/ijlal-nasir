import Image from "next/image";

import { Sky } from "@/components/sky";

const EMAIL = "contact@ijlal.dev";
const LINKEDIN = "https://www.linkedin.com/in/ijlalnasir/";
const GITHUB = "https://github.com/ijlal-nasir";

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
  { title: "A product from nothing", text: "Architecture, build and launch, with one person who can explain every decision." },
  { title: "Mobile apps", text: "React Native apps for iPhone and Android, through to the App Store and Google Play." },
  { title: "AI that does a job", text: "Features that write, design or sort, built into the product people already use." },
  { title: "A team that needs a lead", text: "Code review, clear priorities and steady releases, alongside your developers." },
];

const h2 = "text-balance text-[clamp(2.25rem,5.2vw,4.25rem)] font-bold leading-[1] tracking-[-0.04em]";
const pill = "inline-flex min-h-13 items-center rounded-full px-7 text-[17px] font-semibold transition-colors";

export default function Home() {
  return (
    <>
      <Sky />
      <main>
        <section id="products" className="scroll-mt-6 py-20 md:py-32">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <h2 className={h2}>What I build after hours</h2>
            <p className="mt-5 max-w-[38rem] text-balance text-lg leading-relaxed text-soft md:text-xl">
              Three products so far. I design them, write them and run them myself.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-[86rem] gap-4 px-3 md:mt-16 md:grid-cols-2 md:gap-5 md:px-5">
            <article className="grid overflow-hidden rounded-[2rem] bg-[#c8ff45] text-[#0d0f08] md:col-span-2 md:rounded-[2.75rem] lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)]">
              <div className="p-7 md:p-12 lg:py-16">
                <Image src="/products/postpane.svg" alt="Postpane" width={400} height={100} className="-ml-1 h-12 w-auto" />
                <h3 className="mt-8 text-balance text-3xl font-bold leading-[1.05] tracking-[-0.03em] md:text-5xl">Social posts in your brand, from one sentence.</h3>
                <p className="mt-5 max-w-[30rem] text-lg leading-relaxed">
                  AI could help me build faster than I could tell anyone about it. So I built the part I was missing: it designs the post, writes the caption and schedules it to every channel.
                </p>
                <a href="https://www.postpane.com" className={`${pill} mt-8 bg-[#0d0f08] text-white hover:bg-[#2b3118]`}>
                  Try Postpane free
                </a>
              </div>
              <div className="grid grid-cols-3 gap-3 px-5 pb-0 md:gap-4 lg:grid-cols-2 lg:gap-5 lg:px-0 lg:pr-10">
                {[
                  ["template-2", "A spa post in terracotta", "mt-10 -mb-10 lg:-mb-32 lg:self-end"],
                  ["mine-after", "A travel post about a day in Lisbon", "-mb-10 lg:-mb-10 lg:self-end"],
                  ["template-4", "A yellow post about pitch deck mistakes", "mt-14 -mb-10 lg:hidden"],
                ].map(([file, alt, drop]) => (
                  <Image key={file} src={`/products/${file}.webp`} alt={alt} width={800} height={1000} sizes="(min-width: 1024px) 330px, 32vw" className={`${drop} w-full self-start rounded-lg`} />
                ))}
              </div>
            </article>

            <article className="flex flex-col rounded-[2rem] bg-[#ffb81f] p-7 text-[#131412] md:rounded-[2.75rem] md:p-12">
              <Image src="/products/liftpane.svg" alt="Liftpane" width={306} height={64} className="h-10 w-auto self-start" />
              <h3 className="mt-8 text-balance text-3xl font-bold leading-[1.05] tracking-[-0.03em] md:text-[2.6rem]">Finds the one page worth fixing next.</h3>
              <p className="mt-5 text-lg leading-relaxed">It reads your Google Search Console, tells you what to change, and shows later whether it worked. The waitlist is open.</p>
              <a href="https://www.liftpane.com" className={`${pill} mt-8 self-start bg-[#131412] text-white hover:bg-[#3a3c38]`}>
                Join the Liftpane waitlist
              </a>
              <div aria-hidden className="mt-auto pt-12">
                <div className="space-y-3 rounded-2xl bg-white p-5">
                  {[82, 64].map((w) => (
                    <div key={w} className="h-3 rounded-full bg-[#d9dcd6]" style={{ width: `${w}%` }} />
                  ))}
                  <div className="-mx-2 flex justify-between rounded-lg bg-[#131412] px-4 py-3 font-semibold text-white">
                    <span>Your page</span>
                    <span>Place 3</span>
                  </div>
                  {[72, 88].map((w) => (
                    <div key={w} className="h-3 rounded-full bg-[#d9dcd6]" style={{ width: `${w}%` }} />
                  ))}
                </div>
              </div>
            </article>

            <article className="flex flex-col overflow-hidden rounded-[2rem] bg-[#a9e0ff] p-7 pb-0 text-[#23134f] md:rounded-[2.75rem] md:p-12 md:pb-0">
              <p className="flex h-10 items-center text-3xl font-extrabold tracking-[-0.03em] text-[#5b2be0]">Fluffaboo</p>
              <h3 className="mt-8 text-balance text-3xl font-bold leading-[1.05] tracking-[-0.03em] md:text-[2.6rem]">A game where fluffy friends need your child&apos;s help.</h3>
              <p className="mt-5 text-lg leading-relaxed">For ages 2 to 4. They ask out loud, your child taps, and colors, shapes and counting come along the way. Coming soon to the App Store and Google Play.</p>
              <a href="https://stablesystem.co/fluffaboo" className={`${pill} mt-8 self-start bg-[#5b2be0] text-white hover:bg-[#4a1fc4]`}>
                Meet Fluffaboo
              </a>
              <Image src="/products/bird.webp" alt="Fluffaboo's fluffy purple bird" width={900} height={900} sizes="340px" className="mx-auto mt-auto w-[min(70%,330px)] pt-10" />
            </article>
          </div>
        </section>

        <section className="bg-mist py-20 md:py-32">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[auto_minmax(0,1fr)] md:gap-20 md:px-8">
            <Image src="/ijlal.webp" alt="Ijlal Nasir outdoors, with mountains behind him" width={308} height={308} priority={false} className="size-40 md:size-56" />
            <div>
              <h2 className={h2}>The code was never the hard part.</h2>
              <div className="mt-6 max-w-[40rem] space-y-4 text-lg leading-relaxed text-soft md:text-xl md:leading-[1.65]">
                <p>AI made building so fast that shipping stopped being my bottleneck. Getting people to see the work became the wall. Postpane came out of that, and Liftpane followed.</p>
                <p>I live in Islamabad, work remotely with teams in Europe and the US, and hold a first-class BSc from the University of Hertfordshire.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="scroll-mt-6 py-20 md:py-32">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <h2 className={h2}>What I do by day</h2>
            <ul className="mt-10 md:mt-16">
              {jobs.map((job) => (
                <li key={job.where} className="grid gap-x-10 gap-y-2 border-t border-line py-7 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:py-9">
                  <div>
                    <h3 className="text-2xl font-bold tracking-[-0.02em]">{job.where}</h3>
                    <p className="mt-1 text-soft">
                      {job.role}, {job.when}
                    </p>
                  </div>
                  <p className="text-lg leading-relaxed">{job.what}</p>
                </li>
              ))}
            </ul>
            <p className="border-t border-line pt-7 text-lg leading-relaxed text-soft">
              I also worked on the Snag-A-Slip app for booking boat slips, and on MarinaLife&apos;s web app. Most days I use TypeScript, React, Next.js, React Native, Node.js, Python and Postgres.
            </p>
          </div>
        </section>

        <section className="bg-hill py-20 text-white md:py-32">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <h2 className={h2}>Where I can help you</h2>
            <dl className="mt-10 grid gap-x-16 gap-y-10 md:mt-16 md:grid-cols-2 md:gap-y-14">
              {help.map((item) => (
                <div key={item.title}>
                  <dt className="text-2xl font-bold tracking-[-0.02em] md:text-3xl">{item.title}</dt>
                  <dd className="mt-3 max-w-[30rem] text-lg leading-relaxed text-white/90">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer id="contact" className="scroll-mt-6 py-20 md:py-32">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className={h2}>Tell me what you&apos;re building.</h2>
          <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-soft md:text-xl">A few lines are enough: what it is, where it stands, and when you need it.</p>
          <a href={`mailto:${EMAIL}`} className="mt-8 inline-block text-[clamp(1.6rem,5.6vw,4rem)] font-bold tracking-[-0.03em] text-hill underline decoration-[3px] underline-offset-[0.18em] hover:decoration-[6px]">
            {EMAIL}
          </a>
          <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-7 text-[17px] md:mt-24">
            <a href={LINKEDIN} className="font-semibold underline-offset-4 hover:underline">
              LinkedIn
            </a>
            <a href={GITHUB} className="font-semibold underline-offset-4 hover:underline">
              GitHub
            </a>
            <span className="text-soft sm:ml-auto">Ijlal Nasir, Islamabad</span>
          </div>
        </div>
      </footer>
    </>
  );
}
