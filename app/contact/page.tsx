import type { Metadata } from "next";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Sarthak Neupane for freelance development, design, video editing and creative collaborations.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact — Sarthak Neupane" },
};

export default function ContactPage() {
  return (
    <div className="pt-[72px]">
      <Contact />
    </div>
  );
}
