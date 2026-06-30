"use client";

export default function Header({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <header className="sticky top-0 z-40 border-b border-foreground/10 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
          NosKaza
        </span>
        <button
          onClick={onOpenModal}
          className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-dark"
        >
          Sign in
        </button>
      </div>
    </header>
  );
}
