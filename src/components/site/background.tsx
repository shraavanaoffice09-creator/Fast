export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-40 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(228,61,44,0.35),transparent_70%)] blur-3xl" />
      <div className="absolute bottom-0 right-0 h-[24rem] w-[24rem] translate-x-1/3 rounded-full bg-[radial-gradient(circle_at_center,rgba(26,77,92,0.35),transparent_70%)] blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(249,199,79,0.12),transparent_45%,rgba(228,61,44,0.08))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.65),transparent_55%)]" />
    </div>
  );
}
