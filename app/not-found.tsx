import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-48">
      <p className="label mb-4">404</p>
      <h1 className="font-display text-6xl font-extrabold tracking-tight md:text-9xl">Lost on the trail.</h1>
      <Link href="/" className="link-arrow mt-10 inline-block">
        BACK HOME ↗
      </Link>
    </Container>
  );
}
