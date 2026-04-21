"use client";

import { useActionState, useEffect, useRef } from "react";
import { addComplaint, type FormState } from "./actions";

type Props = { agentId: number };

export function AddComplaintForm({ agentId }: Props) {
  const action = addComplaint.bind(null, agentId);
  const [state, dispatch, pending] = useActionState<FormState, FormData>(action, {});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) formRef.current?.reset();
  }, [state.success]);

  return (
    <details className="group">
      <summary className="cursor-pointer select-none text-sm font-medium text-primary hover:underline">
        + Add complaint
      </summary>
      <form ref={formRef} action={dispatch} className="mt-3 space-y-3 rounded-lg border bg-muted/40 p-3">
        <div>
          <label className="mb-1 block text-xs font-medium" htmlFor="complaint-name">
            Complaint
          </label>
          <input
            id="complaint-name"
            name="name"
            type="text"
            required
            className="w-full rounded-md border bg-background px-3 py-1.5 text-sm"
            placeholder="e.g. Context Window Anxiety"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium" htmlFor="complaint-severity">
            Severity
          </label>
          <select
            id="complaint-severity"
            name="severity"
            required
            className="w-full rounded-md border bg-background px-3 py-1.5 text-sm"
          >
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
            <option value="CRITICAL">CRITICAL</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium" htmlFor="complaint-onset">
            Onset date
          </label>
          <input
            id="complaint-onset"
            name="onsetDate"
            type="date"
            required
            className="w-full rounded-md border bg-background px-3 py-1.5 text-sm"
          />
        </div>
        {state.error && <p className="text-xs text-destructive">{state.error}</p>}
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground disabled:opacity-50"
        >
          {pending ? "Saving…" : "Save complaint"}
        </button>
      </form>
    </details>
  );
}
