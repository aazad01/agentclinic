import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold">AgentClinic</h1>
          <p className="mt-1 text-sm text-muted-foreground">Staff login</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
