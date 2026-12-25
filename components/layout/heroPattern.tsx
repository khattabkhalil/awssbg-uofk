const TILES = [
  { color: "text-purple-400/35", transform: "rotate-12" },
  { color: "text-orange-400/35", transform: "-rotate-45" },
  { color: "text-purple-500/25", transform: "rotate-90" },
  { color: "text-orange-500/25", transform: "rotate-180" },
  { color: "text-purple-300/40", transform: "-rotate-12" },
  { color: "text-orange-300/40", transform: "rotate-45" },
];

function ShieldOutline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="57.62 178.97 72.84 85.07"
      fill="#7b828c"
      stroke="none"
      className={className}
    >
      <path d="m 130.4559,179.0337 -0.0911,52.69041 -5.0756,0.0446 0.004,-47.68386 -62.453897,0.0182 -0.06774,47.42447 -5.143908,-0.14182 -0.0067,-52.41563 z" />
      <path d="m 130.36395,231.7215 c -1.21411,14.69956 -21.64541,29.72961 -36.294826,32.31325 -16.872335,-3.16796 -36.23297,-19.48387 -36.441529,-32.65073 l 5.143967,0.1435 c 1.929825,11.63909 17.169935,22.78478 31.30892,26.94012 14.482538,-4.89087 25.551728,-12.07987 31.210368,-26.7002 z" />
      <path d="m 117.83942,203.19624 -10.61719,-0.01 0.002,26.54716 10.72386,0.003 -0.007,-5.37651 -5.30123,-0.002 -0.01,-5.16982 5.30123,-0.01 0.002,-5.42025 -5.30371,0.0149 v -5.17478 l 5.35082,-0.0149 -0.007,-5.38553 z" />
      <path d="m 80.777782,192.57686 -0.01074,10.61719 26.547168,-1.5e-4 0.004,-10.72387 -5.37651,0.007 -0.002,5.30123 -5.169821,0.01 -0.0096,-5.30124 -5.42025,-0.002 0.01454,5.30371 -5.17478,-3.2e-4 -0.01452,-5.35083 -5.38553,0.007 z" />
      <path d="m 107.35728,240.21009 0.0287,-10.61716 -26.547133,-0.0447 -0.02212,10.72385 5.376515,0.002 0.01096,-5.30122 5.169836,-0.001 6.43e-4,5.30125 5.420239,0.0112 -0.0056,-5.30373 5.17478,0.009 0.005,5.35084 5.38554,0.002 z" />
      <path d="m 70.276678,229.71938 10.617195,5e-4 -0.02564,-26.54716 -10.723869,0.006 0.01216,5.37651 5.301229,-0.003 0.01496,5.16981 -5.301229,0.0147 0.0032,5.42025 5.303695,-0.0194 0.0046,5.17478 -5.350814,0.0197 0.01217,5.38552 z" />
    </svg>
  );
}

export default function HeroPattern({ opacity }: { opacity?: string }) {
  const count = 140;

  return (
    <div
      aria-hidden="true"
      style={{opacity: opacity}}
      className="pointer-events-none absolute inset-0 h-full min-h-full w-full grid grid-flow-row grid-cols-[repeat(auto-fill,minmax(96px,1fr))] auto-rows-[96px] gap-6 overflow-hidden p-4 md:grid-cols-[repeat(auto-fill,minmax(120px,1fr))] md:auto-rows-[120px]"
    >
      {
        Array.from({ length: count }).map((_, i) => {
          const tile = TILES[(i * 7 + Math.floor(i / 3)) % TILES.length];

          return (
            <div
              key={i}
              className={`flex h-full w-full items-center justify-center p-2 ${tile.transform}`}
            >
              <ShieldOutline className="h-full w-full object-contain" />
            </div>
          );
        })
      }
    </div >
  );
}