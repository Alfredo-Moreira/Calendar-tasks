export default function Footer() {
  return (
    <footer className="border-t border-foreground/10 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-6 text-sm text-foreground/50">
        <span className="font-semibold text-foreground/70">NosKaza</span>
        <span>&copy; {new Date().getFullYear()} NosKaza. All rights reserved.</span>
      </div>
    </footer>
  );
}
