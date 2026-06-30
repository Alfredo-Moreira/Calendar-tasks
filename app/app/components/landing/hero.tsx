"use client";

export default function Hero({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24 text-center sm:py-32">
      <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
        Your household,{" "}
        <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
          organized
        </span>
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-foreground/60">
        Shared calendars, tasks, and coordination for every member of your home.
        NosKaza keeps everyone on the same page.
      </p>
      <button
        onClick={onOpenModal}
        className="mt-10 inline-block rounded-xl bg-gradient-to-r from-accent to-primary px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-transform hover:scale-105 active:scale-100"
      >
        Get Started
      </button>
    </section>
  );
}
