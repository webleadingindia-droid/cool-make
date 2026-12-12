import Link from "next/link";
import PageShell from "@/components/PageShell";
export default function NotFound() {
  return (
    <PageShell>
      <section className="bg-navy px-5 pb-24 pt-40 text-center text-white">
        <h1 className="text-5xl font-extrabold">Page not found</h1>
        <p className="mt-4 text-white/70">The page you are looking for does not exist.</p>
        <Link href="/" className="btn-primary mt-8">Back to Home</Link>
      </section>
    </PageShell>
  );
}
