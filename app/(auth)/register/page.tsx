import { register } from "@/app/actions";
import { AuthForm } from "@/app/components/AuthForm";

export const dynamic = "force-static";

export default function RegisterPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 px-5 py-12">
      <section className="w-full rounded-lg border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-black tracking-tight">Create account</h1>
        <p className="mt-2 text-zinc-600">Register to start writing posts.</p>
        <div className="mt-8">
          <AuthForm
            action={register}
            buttonLabel="Register"
            footerHref="/login"
            footerLabel="Log in"
            footerText="Already have an account?"
          />
        </div>
      </section>
    </main>
  );
}
