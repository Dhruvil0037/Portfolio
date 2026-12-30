"use client";

export default function ThemeButton() {
  const flip = (event: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const mode = root.dataset.mode === "dark" ? "light" : "dark";
    const apply = () => {
      root.dataset.mode = mode;
      try {
        localStorage.setItem("mode", mode);
      } catch {}
      window.dispatchEvent(new Event("modechange"));
    };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();

    // The new colours open as a circle from the button.
    const box = event.currentTarget.getBoundingClientRect();
    const at = `${box.x + box.width / 2}px ${box.y + box.height / 2}px`;
    document
      .startViewTransition(apply)
      .ready.then(() =>
        root.animate(
          { clipPath: [`circle(0 at ${at})`, `circle(${Math.hypot(innerWidth, innerHeight)}px at ${at})`] },
          { duration: 700, easing: "cubic-bezier(.7,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => {});
  };

  return (
    <button className="theme" onClick={flip} aria-label="Switch between light and dark">
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M10 2.500a7.500 7.500 0 1 0 0 15z" fill="currentColor" />
        <circle cx="10" cy="10" r="7.500" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    </button>
  );
}
