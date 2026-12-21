export default function Loading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="glass-card h-44 rounded-[28px] opacity-70 sm:h-52" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="glass-card h-36 rounded-2xl opacity-60" />
        <div className="glass-card h-36 rounded-2xl opacity-60" />
      </div>
    </div>
  );
}
