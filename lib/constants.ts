export interface Event {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    title: "React Conf 2026",
    image: "/images/event1.png",
    slug: "react-conf-2026",
    location: "San Francisco, CA, USA",
    date: "March 10–11, 2026",
    time: "9:00 AM – 6:00 PM PT",
  },
  {
    title: "Next.js Conf 2026",
    image: "/images/event2.png",
    slug: "nextjs-conf-2026",
    location: "London, UK & Online",
    date: "April 14, 2026",
    time: "10:00 AM – 5:00 PM BST",
  },
  {
    title: "JSConf EU 2026",
    image: "/images/event3.png",
    slug: "jsconf-eu-2026",
    location: "Berlin, Germany",
    date: "June 5–7, 2026",
    time: "9:30 AM – 6:00 PM CEST",
  },
  {
    title: "Google I/O 2026",
    image: "/images/event4.png",
    slug: "google-io-2026",
    location: "Mountain View, CA, USA",
    date: "May 12–14, 2026",
    time: "9:00 AM – 5:30 PM PT",
  },
  {
    title: "AWS re:Invent 2025",
    image: "/images/event5.png",
    slug: "aws-reinvent-2025",
    location: "Las Vegas, NV, USA",
    date: "Dec 2–6, 2025",
    time: "8:00 AM – 7:00 PM PT",
  },
  {
    title: "HackMIT 2026",
    image: "/images/event6.png",
    slug: "hackmit-2026",
    location: "Cambridge, MA, USA",
    date: "Jan 24–25, 2026",
    time: "6:00 PM – 8:00 PM ET",
  },
];
