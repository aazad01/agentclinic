"use client";

import { useActionState } from "react";
import { prescribeTherapy, type FormState } from "./actions";

type Therapy = { id: number; name: string };
type Props = { ailmentId: number; therapies: Therapy[] };

export function PrescribeTherapyForm({ ailmentId, therapies }: Props) {
  const [state, dispatch, pending] = useActionState<FormState, FormData>(prescribeTherapy, {});

  return (
    <details className="group">
      <summary className="cursor-pointer select-none text-xs font-medium text-primary hover:underline">
        + Prescribe therapy
      </summary>
      <form action={dispatch} className="mt-2 flex flex-wrap items-end gap-2">
        <input type="hidden" name="ailmentId" value={ailmentId} />
        <select
          name="therapyId"
          required
          className="rounded-md border bg-background px-2 py-1 text-xs"
        >
          {therapies.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-primary px-3 py-1 text-xs font-medium text-primary-foreground disabled:opacity-50"
        >
          {pending ? "…" : "Prescribe"}
        </button>
        {state.error && <p className="w-full text-xs text-destructive">{state.error}</p>}
      </form>
    </details>
  );
}
