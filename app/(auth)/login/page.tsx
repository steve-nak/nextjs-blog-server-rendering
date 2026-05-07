import { login } from "@/app/actions";
import { AuthForm } from "@/app/components/AuthForm";

export const dynamic = "force-static";

export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 px-5 py-12">
      <section className="w-full rounded-lg border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-black tracking-tight">Welcome back</h1>
        <p className="mt-2 text-zinc-600">Sign in to publish and manage posts.</p>
        <div className="mt-8">
          <AuthForm
            action={login}
            buttonLabel="Log in"
            footerHref="/register"
            footerLabel="Create one"
            footerText="Need an account?"
          />
        </div>
      </section>
    </main>
  );
}
