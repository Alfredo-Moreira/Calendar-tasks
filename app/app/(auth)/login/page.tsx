import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/options";
import GoogleSignInButton from "./google-sign-in-button";

export default async function LoginPage() {
  const session = await auth();

  if (session) {
    redirect("/");
  }

  return (
    <div className="flex flex-col items-center gap-8 py-12">
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          HouseCal
        </h1>
        <p className="text-base text-foreground/60">
          Your household calendar and tasks, all in one place.
        </p>
      </div>

      <GoogleSignInButton />
    </div>
  );
}
