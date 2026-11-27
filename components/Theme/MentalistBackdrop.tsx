import PaintedSmiley from "./PaintedSmiley";

/** Fixed background for the Mentalist skin: window-blind light and a faint painted smiley. */
export default function MentalistBackdrop() {
  return (
    <div aria-hidden="true" className="skin-mentalist">
      <div className="blinds-light" />
      <div className="smiley-watermark pointer-events-none fixed -bottom-10 -right-10 -z-10 w-[min(42vw,460px)] -rotate-[8deg]">
        <PaintedSmiley seed={7} className="w-full" />
      </div>
    </div>
  );
}
