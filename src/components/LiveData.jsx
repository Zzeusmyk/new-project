import { useFetch } from "../lib/useFetch";
import { useToast } from "./Toast";
import Card, { CardHeader } from "./Card";
import Badge from "./Badge";
import Button from "./Button";
import { Bolt } from "./Icons";

const ENDPOINT = "https://dummyjson.com/products?limit=6&select=title,price,rating,category,thumbnail,stock";

function Stars({ value = 0 }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-amber-400" title={`${value} / 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24"
          fill={i < Math.round(value) ? "currentColor" : "none"}
          stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="m12 2 3 6.5 7 .9-5 4.7 1.3 7L12 17.8 5.4 21l1.3-7-5-4.7 7-.9L12 2Z" />
        </svg>
      ))}
    </span>
  );
}

function Skeleton() {
  return (
    <div className="glass glass-edge rounded-glass p-4">
      <div className="aspect-[4/3] w-full animate-pulse rounded-xl bg-surface/10" />
      <div className="mt-4 h-4 w-3/4 animate-pulse rounded bg-surface/10" />
      <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-surface/10" />
    </div>
  );
}

export default function LiveData() {
  const { data, loading, error, refetch } = useFetch(ENDPOINT, {
    transform: (json) => json.products ?? [],
  });
  const { toast } = useToast();

  const handleRefresh = async () => {
    await refetch();
    toast({ title: "Refreshed", description: "Latest products loaded.", variant: "success" });
  };

  return (
    <Card hover={false}>
      <CardHeader
        title="Live data"
        subtitle="Fetched from a real REST API — with loading, error & retry states"
        icon={<Bolt width={20} height={20} />}
        action={
          <Button size="sm" variant="glass" onClick={handleRefresh} loading={loading}>
            Refresh
          </Button>
        }
      />

      {/* Error state */}
      {error && !loading && (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-rose-400/20 bg-rose-500/5 px-6 py-10 text-center">
          <p className="text-sm text-rose-300">⚠ {error}</p>
          <Button size="sm" variant="outline" onClick={refetch}>
            Try again
          </Button>
        </div>
      )}

      {/* Loading skeletons */}
      {loading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} />
          ))}
        </div>
      )}

      {/* Success */}
      {!loading && !error && data && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((p) => (
            <div
              key={p.id ?? p.title}
              className="group glass glass-edge overflow-hidden rounded-glass p-4 transition-all duration-300 hover:-translate-y-1 hover:border-edge/20"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface/5">
                <img
                  src={p.thumbnail}
                  alt={p.title}
                  loading="lazy"
                  className="size-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
                <Badge tone={p.stock > 20 ? "success" : "warning"} className="absolute right-2 top-2">
                  {p.stock > 0 ? `${p.stock} in stock` : "Sold out"}
                </Badge>
              </div>
              <div className="mt-4 flex items-start justify-between gap-2">
                <h4 className="text-sm font-semibold leading-snug text-content line-clamp-1">
                  {p.title}
                </h4>
                <span className="shrink-0 text-sm font-bold text-aurora-300">
                  ${p.price}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <Badge>{p.category}</Badge>
                <Stars value={p.rating} />
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
