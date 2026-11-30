export function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`animate-pulse rounded-md bg-white/10 ${className}`} />;
}

export function TrackRowsSkeleton({ count = 3 }: { count?: number }) {
  return (
    <ul role="status" aria-label="Loading" className="space-y-3">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="flex items-center gap-4 px-3 py-2">
          <Skeleton className="size-6" />
          <Skeleton className="size-12 shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-1/3" />
            <Skeleton className="h-3 w-1/5" />
          </div>
        </li>
      ))}
    </ul>
  );
}