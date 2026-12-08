import Hero from "@/components/Hero";
import JoinCta from "@/components/JoinCta";
import Stats from "@/components/Stats";
import UpcomingEvents from "@/components/UpcomingEvents";
import WhatWeDo from "@/components/WhatWeDo";
import Community from "@/components/Community";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <Stats />
      <WhatWeDo />
      <UpcomingEvents />
      <Community />
      <JoinCta />
    </div>
  );
}
