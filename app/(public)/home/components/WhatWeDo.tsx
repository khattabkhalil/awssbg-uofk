import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";

type Card = {
  title: string;
  text: string;
  cta: string;
  href: string;
  ctaClass: string;
  icon: ReactNode;
};

const cards: Card[] = [
  {
    title: "Learn",
    text: "Explore AWS, cloud computing, software engineering, and emerging technologies through workshops, courses, and hands-on learning.",
    cta: "Explore Courses",
    href: "#",
    ctaClass: "text-ink",
    icon: (
      <Image
        src="/Icons_Trophy_Amber.png"
        alt="Trophy Icon"
        height={30}
        width={30}
      />
    ),
  },
  {
    title: "Build",
    text: "Turn ideas into working projects, experiment with cloud technologies, and learn by building.",
    cta: "Explore Projects",
    href: "#",
    ctaClass: "text-ink",
    icon: (
      <Image
        src="/Icons_Ladder_Amber.png"
        alt="Ladder Icon"
        height={30}
        width={22}
      />
    ),
  },
  {
    title: "Connect",
    text: "Meet students, developers, mentors, and technology enthusiasts through events and collaborative activities.",
    cta: "Meet Our Team",
    href: "/team",
    ctaClass: "text-ink",
    icon: (
      <Image
        src="/Icons_Teams_Amber.png"
        alt="Teams Icon"
        height={30}
        width={40}
      />
    ),
  },
];

export default function WhatWeDo() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-page px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-base font-bold uppercase tracking-[0.2em] text-slate-600">
            What we do
          </p>
          <h2 className="tracking-tightmt-3 text-5xl font-extrabold tracking-tight">
            Learn. Build. 
            <span className="text-brand"> Connect.</span>
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Everything we do is centered around helping students turn technical
            curiosity into practical experience.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <article
              key={c.title}
              className="flex flex-col rounded-3xl border border-purple-100 bg-purple-200 p-7"
            >
              {/* bg-brand-light */}
              <span className="grid h-[50px] w-[50px] place-items-center rounded-xl">
                {c.icon}
              </span>
              <h3 className="mt-6 text-2xl font-bold">{c.title}</h3>
              <p className="mt-3 flex-1 leading-7 text-slate-600">{c.text}</p>
              <Link
                href={c.href}
                className={`mt-8 font-semibold hover:underline ${c.ctaClass}`}
              >
                {c.cta}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
