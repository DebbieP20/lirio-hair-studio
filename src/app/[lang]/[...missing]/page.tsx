import { notFound } from "next/navigation";

// Prebuilt, so unknown addresses get the not-found page with a real 404 status.
export function generateStaticParams() {
  return [{ missing: ["__not-found"] }];
}

export default function Missing() {
  notFound();
}
