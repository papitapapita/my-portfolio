const STEPS = 6;

export function Stairs() {
  return (
    <div
      aria-hidden="true"
      className="stairs h-screen w-full fixed inset-0 pointer-events-none z-40 flex overflow-hidden"
    >
      {Array.from({ length: STEPS }, (_, index) => (
        <div
          key={index}
          className="stair h-full w-full bg-accent"
          style={{ animationDelay: `${(STEPS - index - 1) * 30}ms` }}
        />
      ))}
    </div>
  );
}
