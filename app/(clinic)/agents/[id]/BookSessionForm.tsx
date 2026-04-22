"use client";

import { useActionState, useEffect, useRef } from "react";
import { bookSession, type FormState } from "./actions";

type Props = { agentId: number };

export function BookSessionForm({ agentId }: Props) {
  const action = bookSession.bind(null, agentId);
  const [state, dispatch, pending] = useActionState<FormState, FormData>(action, {});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) formRef.current?.reset();
  }, [state.success]);

  return (
    <details className="group">
      <summary className="cursor-pointer select-none text-sm font-medium text-primary hover:underline">
        + Book session
      </summary>
      <form ref={formRef} action={dispatch} className="mt-3 space-y-3 rounded-lg border bg-muted/40 p-3">
        <div>
          <label className="mb-1 block text-xs font-medium" htmlFor="session-staff">
            Staff member
          </label>
          <input
            id="session-staff"
            name="staffName"
            type="text"
            required
            className="w-full rounded-md border bg-background px-3 py-1.5 text-sm"
            placeholder="e.g. Dr. Alia Hassan"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium" htmlFor="session-date">
            Date & time
          </label>
          <input
            id="session-date"
            name="scheduledAt"
            type="datetime-local"
            required
            className="w-full rounded-md border bg-background px-3 py-1.5 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium" htmlFor="session-notes">
            Notes (optional)
          </label>
          <textarea
            id="session-notes"
            name="notes"
            rows={2}
            className="w-full rounded-md border bg-background px-3 py-1.5 text-sm"
            placeholder="Session goals or context…"
          />
        </div>
        {state.error && <p className="text-xs text-destructive">{state.error}</p>}
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground disabled:opacity-50"
        >
          {pending ? "Booking…" : "Book session"}
        </button>
      </form>
    </details>
  );
}
