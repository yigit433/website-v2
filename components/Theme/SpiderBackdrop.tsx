import HangingSpider from "./HangingSpider";
import Skyline from "./Skyline";
import SpiderWeb from "./SpiderWeb";

/**
 * Fixed background for the Spider-Man skin: halftone dots in the top corner,
 * a web strung across the top-left, a spider letting itself down on the
 * right and the city skyline along the bottom.
 */
export default function SpiderBackdrop() {
  return (
    <div aria-hidden="true" className="skin-spider pointer-events-none">
      <div className="halftone-corner fixed right-0 top-0 -z-10 h-[65vh] w-[55vw]" />
      <SpiderWeb
        seed={7}
        from={0}
        to={90}
        spokes={7}
        rings={9}
        cx={0}
        cy={0}
        r={198}
        className="spider-web backdrop-web fixed left-0 top-0 -z-10 w-[min(44vw,560px)]"
      />
      <HangingSpider length={150} className="fixed right-[9%] top-0 -z-10 max-md:hidden" spiderClassName="w-9 h-9" />
      <Skyline seed={433} className="fixed inset-x-0 bottom-0 -z-10 h-[24vh] max-h-[220px] w-full" />
    </div>
  );
}
