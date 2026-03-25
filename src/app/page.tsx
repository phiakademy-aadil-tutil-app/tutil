import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 bg-gradient-to-b from-sky-50 to-white dark:from-slate-950 dark:to-slate-900">
      <main className="flex flex-col items-center justify-center text-center max-w-2xl gap-8">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white">
          Welcome to <span className="text-sky-500">TUTIL</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300">
          The smart study and tuition management platform tailored for the modern Indian institute.
        </p>
        <div className="flex gap-4">
          <Link href="/login">
            <Button size="lg" className="bg-sky-500 hover:bg-sky-600 font-semibold px-8 rounded-full">
              Get Started
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
