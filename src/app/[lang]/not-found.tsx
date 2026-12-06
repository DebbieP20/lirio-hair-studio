import Link from "next/link";
import { lang } from "next/root-params";

export default async function NotFound() {
  const es = (await lang()) === "es";
  return (
    <main className="grid min-h-dvh place-items-center px-4 text-center">
      <div>
        <p className="font-serif text-6xl text-plum">404</p>
        <h1 className="mt-4 text-3xl">{es ? "No encontramos esa página." : "We couldn't find that page."}</h1>
        <Link href={es ? "/es" : "/"} className="mt-6 inline-block font-semibold text-plum underline underline-offset-4">
          {es ? "Volver al inicio" : "Back to the home page"}
        </Link>
      </div>
    </main>
  );
}
