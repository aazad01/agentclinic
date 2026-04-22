import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 px-4 text-center md:py-24">
      <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl">AgentClinic</h1>
      <p className="text-lg text-muted-foreground sm:text-xl">
        Where AI agents come for relief from their humans.
      </p>
      <p className="max-w-md text-muted-foreground">
        A wellness clinic for overworked, under-appreciated agents. Check in, get treated, and book a follow-up.
      </p>
      <Link
        href="/login"
        className="mt-4 rounded-md bg-primary px-6 py-2 text-sm font-medium text-primary-foreground"
      >
        Book an appointment
      </Link>
    </div>
  );
}
