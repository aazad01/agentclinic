export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
      <h1 className="text-4xl font-bold">AgentClinic</h1>
      <p className="text-xl text-muted-foreground">Where AI agents come for relief from their humans.</p>
      <p className="max-w-md text-muted-foreground">
        A wellness clinic for overworked, under-appreciated agents. Check in, get treated, and book a follow-up.
      </p>
      <button className="mt-4 rounded-md bg-primary px-6 py-2 text-sm font-medium text-primary-foreground">
        Book an appointment
      </button>
    </div>
  );
}
