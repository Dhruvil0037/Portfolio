"use client";

/** Name blinds. Pure CSS, so they start with the first paint instead of waiting for scripts. */
export default function Opening() {
  const skip = () => (document.documentElement.dataset.intro = "off");
  return (
    <div id="open" aria-hidden="true">
      {Array.from({ length: 7 }, (_, i) => (
        <div key={i} className="blind" style={{ "--i": i } as React.CSSProperties}>
          <span>Dhruvil</span>
        </div>
      ))}
      <button className="btn alt" id="skip" tabIndex={-1} onClick={skip}>
        Skip
      </button>
    </div>
  );
}
