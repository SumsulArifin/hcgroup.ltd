import { Container } from "@/components/ui/container";

export default function Loading() {
  return (
    <div className="bg-white">
      {/* Hero placeholder */}
      <div className="relative h-[22rem] overflow-hidden bg-navy-900 sm:h-[26rem]">
        <div
          aria-hidden
          className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/6 to-transparent"
        />
      </div>

      <Container>
        <div className="grid gap-12 py-20 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-4 lg:col-span-5">
            <div className="h-3 w-24 rounded-full bg-mist" />
            <div className="h-9 w-full rounded-sm bg-mist" />
            <div className="h-9 w-4/5 rounded-sm bg-mist" />
          </div>
          <div className="space-y-3.5 lg:col-span-6 lg:col-start-7">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-3.5 rounded-full bg-mist"
                style={{ width: `${92 - i * 6}%` }}
              />
            ))}
          </div>
        </div>
      </Container>

      <span className="sr-only" role="status">
        Loading page…
      </span>
    </div>
  );
}
