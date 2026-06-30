import { auth } from "@/lib/auth/options";

export default async function DashboardPage() {
  const session = await auth();

  return (
    <main className="flex min-h-dvh items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-2xl font-bold">Welcome, {session?.user?.name}</h1>
        <p className="mt-2 text-foreground/60">Dashboard coming soon.</p>
      </div>
    </main>
  );
}
