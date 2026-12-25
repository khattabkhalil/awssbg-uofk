// later, we'll need a way to handle the backend calles, this way make it easy to handle it :)

import type { EventItem } from "@/app/(public)/events/components/types";

export const featuredEvent: EventItem = {
  id: "aws-cloud-foundations",
  slug: "aws-cloud-foundations",
  title: "AWS Cloud Foundations",
  description:
    "Learn the fundamentals of cloud computing and core AWS services through a practical, beginner-friendly session with hands-on labs.",
  category: "Workshop · AWS Fundamentals",
  status: "open",
  dateBadge: { month: "Oct", day: "24" },
  meta: {
    date: "24 October 2026",
    weekday: "Saturday",
    time: "10:00 AM - 1:00 PM",
    location: "University of Khartoum · In Person",
    audience: "Beginner · English & Arabic",
  },
};

export const upcomingEvents: EventItem[] = [
  {
    id: "intro-serverless",
    slug: "intro-serverless",
    title: "Introduction to Serverless",
    description:
      "Build event-driven apps with AWS Lambda, API Gateway, and managed services — no servers to manage.",
    category: "Tech Talk",
    status: "open",
    coverVariant: "dusk",
    coverIcon: "serverless",
    dateBadge: { month: "Oct", day: "30" },
    meta: {
      date: "30 October 2026",
      time: "5:00 PM - 7:00 PM",
      location: "Online",
    },
  },
  {
    id: "cloud-practitioner-prep",
    slug: "cloud-practitioner-prep",
    title: "Cloud Practitioner Prep",
    description:
      "A guided study session covering exam topics for the AWS Cloud Practitioner certification.",
    category: "Study Session",
    status: "open",
    coverVariant: "purple",
    coverIcon: "book",
    dateBadge: { month: "Nov", day: "05" },
    meta: {
      date: "05 November 2026",
      time: "4:00 PM - 6:00 PM",
      location: "University of Khartoum",
    },
  },
  {
    id: "docker-containers",
    slug: "docker-containers",
    title: "Docker & Containers",
    description:
      "Get hands-on with containerisation — images, volumes, networks, and running containers in the cloud.",
    category: "Workshop",
    status: "almost",
    coverVariant: "steel",
    coverIcon: "containers",
    dateBadge: { month: "Nov", day: "12" },
    meta: {
      date: "12 November 2026",
      time: "10:00 AM - 1:00 PM",
      location: "University of Khartoum",
    },
  },
];
