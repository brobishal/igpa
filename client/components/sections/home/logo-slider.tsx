import Image from "next/image";
import { PARTNERS } from "@/content/site";

/** Partner logos in one slowly moving row. With reduced motion on, they wrap and stay still. */
/** Hovering over the row stops it. `children` sits under the logos. */
export function LogoSlider({ children }: { children?: React.ReactNode }) {
  return (
    <div className="mt-3">
      <div className="overflow-hidden bg-white motion-safe:[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="logo-track flex w-max motion-reduce:w-full">
          {/* The second copy makes the loop seamless; screen readers skip it. */}
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className={copy ? "flex motion-reduce:hidden" : "flex motion-reduce:flex-wrap motion-reduce:justify-center"}>
              {PARTNERS.map(([name, , , logo]) => (
                <li key={name} className="grid min-h-32 w-80 shrink-0 place-items-center px-2 py-3 text-center text-base font-semibold text-slate">
                  {logo ? <Image src={logo} alt={name} width={400} height={200} sizes="320px" loading="eager" className="h-24 w-auto max-w-full object-contain md:h-28" /> : name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      {/* <div className="mt-3 flex justify-center">{children}</div> */}
    </div>
  );
}
