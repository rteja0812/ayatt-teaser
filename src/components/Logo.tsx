export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-baseline font-semibold tracking-tight ${className}`}>
      <span className="text-4xl md:text-5xl leading-none">āyatt</span>
      <span className="text-4xl md:text-5xl leading-none text-sky-500">.ai</span>
    </div>
  );
}
