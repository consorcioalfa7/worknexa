import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import * as Icons from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "./status-badge";
import { products, statusLabel, type Product } from "@/config/products";
import { cn } from "@/lib/utils";

function ProductIcon({ name }: { name: string }) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[name] || Icons.Box;
  return <Icon className="size-5" />;
}

export function ProductCard({ product }: { product: Product }) {
  const tone =
    product.status === "available"
      ? "available"
      : product.status === "early-access"
      ? "early-access"
      : "planned";

  return (
    <Card
      className={cn(
        "group relative flex flex-col overflow-hidden border-border bg-card/40 wn-glass transition-all hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5",
        "bg-gradient-to-br",
        product.accent
      )}
    >
      <CardContent className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-background/60 text-primary">
            <ProductIcon name={product.icon} />
          </div>
          <StatusBadge tone={tone as "available" | "early-access" | "planned"}>
            {statusLabel(product.status)}
          </StatusBadge>
        </div>

        <h3 className="mt-5 text-lg font-semibold text-foreground">
          {product.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {product.tagline}
        </p>

        <ul className="mt-5 flex-1 space-y-2">
          {product.capabilities.slice(0, 4).map((cap) => (
            <li key={cap} className="flex items-start gap-2 text-sm text-muted-foreground">
              <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
              <span>{cap}</span>
            </li>
          ))}
        </ul>

        <Link
          href="/products"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/80"
        >
          Learn more
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </CardContent>
    </Card>
  );
}

export function ProductGrid() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}
