import SpiderMark from "./SpiderMark";

type Props = {
  className?: string;
  /** Length of the thread in pixels. */
  length?: number;
  /** Classes for the spider itself (size). */
  spiderClassName?: string;
};

/**
 * A spider hanging head-down on a thread, gently bobbing. The thread starts
 * a little above the box, so its end stays out of sight as it bobs; place
 * the box where the thread is tied (an edge, the middle of a web).
 */
export default function HangingSpider({ className = "", length = 60, spiderClassName = "w-7 h-7" }: Props) {
  return (
    <div aria-hidden="true" className={className}>
      <div className="spider-dangle flex flex-col items-center" style={{ marginTop: -8 }}>
        <span className="w-px bg-[color:var(--web)] opacity-70" style={{ height: length + 8 }} />
        <SpiderMark className={`-mt-1.5 rotate-180 ${spiderClassName}`} />
      </div>
    </div>
  );
}
