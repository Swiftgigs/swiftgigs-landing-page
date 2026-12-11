import Image from 'next/image';

/* Positions are percentages of /nigeria-map.svg, projected from each
   city's real coordinates. The portraits are stock photos used as
   illustration, not actual Swiftgigs workers. */
const pins = [
  { city: 'Sokoto',    photo: 2, x: 21.4, y: 8.5 },
  { city: 'Ilorin',    photo: 3, x: 15.6, y: 56.0 },
  { city: 'Lagos',     photo: 5, x: 5.8,  y: 76.6 },
  { city: 'Maiduguri', photo: 4, x: 87.6, y: 21.1 },
  { city: 'Yola',      photo: 1, x: 81.8, y: 48.7 },
  { city: 'Abuja',     photo: 6, x: 40.2, y: 50.2, central: true },
  { city: 'Enugu',     photo: 7, x: 40.3, y: 77.3, central: true },
];

/* `edgesOnly` drops the central cities, for when something sits on top of
   the middle of the map (the hero phone, the waitlist form). */
export function NigeriaMap({
  className = '', dotsClassName = '', pinsClassName = '', edgesOnly = false,
}: { className?: string; dotsClassName?: string; pinsClassName?: string; edgesOnly?: boolean }) {
  return (
    <div className={`pointer-events-none aspect-[1000/804] ${className}`} aria-hidden>
      <Image src="/nigeria-map.svg" alt="" fill priority className={dotsClassName} />
      <div className={`absolute inset-0 ${pinsClassName}`}>
      <span className="absolute right-[6%] top-[60%] text-[11px] text-foreground/40">Illustrative</span>
      {pins.filter((pin) => !edgesOnly || !pin.central).map((pin, i) => (
        <div key={pin.city} className="absolute" style={{ left: `${pin.x}%`, top: `${pin.y}%` }}>
          {/* the exact spot on the map */}
          <span className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-4 ring-primary/15" />
          <div className="absolute bottom-2 left-0 -translate-x-1/2">
            <div className="flex flex-col items-center animate-in fade-in slide-in-from-bottom-3 duration-700 fill-mode-both"
              style={{ animationDelay: `${500 + i * 140}ms` }}>
              <span className="mb-1.5 whitespace-nowrap rounded-full bg-white/90 px-2 sm:px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-foreground/70 shadow-sm backdrop-blur">
                {pin.city}
              </span>
              <span className="block rounded-full bg-white p-[3px] shadow-[0_10px_24px_-8px_rgba(32,22,48,0.4)]">
                <Image src={`/avatars/pin-${pin.photo}.jpg`} alt="" width={48} height={48} className="size-9 sm:size-12 rounded-full object-cover" />
              </span>
              {/* pointer down to the spot */}
              <span className="-mt-1 size-2 rotate-45 bg-white" />
            </div>
          </div>
        </div>
      ))}
      </div>
    </div>
  );
}
