import { Shirt, Smartphone, Sofa, Sparkles, SprayCan } from "lucide-react";
import type { CategoryId } from "@/lib/types";

const icons = { electronics: Smartphone, home: Sofa, perfumes: SprayCan, fashion: Shirt, beauty: Sparkles };

export function CategoryIcon({ id, className }: { id: CategoryId; className?: string }) {
  const Icon = icons[id];
  return <Icon className={className} aria-hidden />;
}
