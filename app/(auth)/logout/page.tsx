import { logout } from "@/app/actions";

export const dynamic = "force-static";

export default function LogoutPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 px-5 py-12">
      <section className="w-full rounded-lg border border-zinc-200 bg-white p-6 text-center shadow-sm sm:p-8">
        <h1 className="text-3xl font-black tracking-tight">Log out</h1>
        <p className="mt-2 text-zinc-600">
          End your session on this browser.
        </p>
        <form action={logout} className="mt-8">
          <button
            type="submit"
            className="rounded-lg bg-zinc-950 px-5 py-3 font-semibold text-white transition hover:bg-teal-700"
          >
            Log out
          </button>
        </form>
      </section>
    </main>
  );
}
