import { LoginForm } from "./login-form";

export const metadata = {
  title: "Login | TUTIL",
  description: "Sign in to your TUTIL account.",
};

export default function LoginPage() {
  const isDev = process.env.NODE_ENV === "development";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-slate-50 dark:bg-slate-950">
      <div className="w-full max-w-sm">
        <div className="flex flex-col space-y-2 text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Welcome back
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Enter your credentials to access your account
          </p>
        </div>
        <LoginForm isDev={isDev} />
      </div>
    </div>
  );
}
