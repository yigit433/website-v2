import BloodDrip from "./BloodDrip";
import BrushStroke from "./BrushStroke";
import HazardStripe from "./HazardStripe";
import PortalWave from "./PortalWave";
import Saber from "./Saber";
import WebStrand from "./WebStrand";

type Props = {
  /** Seed for the organic shapes (drips, brush stroke). */
  seed?: number;
  /** Extra classes for every variant (margins, alignment). */
  className?: string;
};

/**
 * The heading underline of the active skin: blood drips (Dexter), a painted
 * brush stroke (The Mentalist), hazard tape (Breaking Bad), a portal wave
 * (Rick and Morty), an igniting blade (Star Wars) or a strand of web
 * (Spider-Man). Renders nothing visible
 * on the Classic skin.
 */
export default function SectionUnderline({ seed = 1, className = "" }: Props) {
  return (
    <>
      <BloodDrip count={4} seed={seed} maxLength={26} className={`skin-blood h-7 w-28 ${className}`} />
      <BrushStroke seed={seed + 1} className={`skin-mentalist mt-1 h-3 w-28 ${className}`} />
      <HazardStripe className={`skin-chem mt-1.5 h-2 w-28 ${className}`} />
      <PortalWave className={`skin-portal mt-1 h-3 w-28 ${className}`} />
      <Saber className={`skin-sith mt-1.5 h-2.5 w-32 ${className}`} />
      <WebStrand className={`skin-spider mt-1.5 h-3 w-32 ${className}`} />
    </>
  );
}
