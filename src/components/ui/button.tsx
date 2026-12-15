import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "accent" | "outline" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-[background-color,color,border-color,transform,box-shadow,filter] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 select-none";
const variants: Record<Variant, string> = {
  primary: "bg-brand text-brand-fg shadow-sm shadow-brand/20 hover:brightness-110 hover:shadow-lg hover:shadow-brand/25",
  accent: "bg-accent text-accent-fg font-bold shadow-md shadow-accent/25 hover:brightness-110 hover:shadow-lg hover:shadow-accent/30",
  outline: "border border-line bg-card text-fg hover:border-brand hover:text-brand-ink",
  ghost: "text-fg hover:bg-subtle",
  light: "bg-white text-[#111827] hover:bg-white/90",
};
const sizes: Record<Size, string> = { sm: "h-9 px-4 text-sm", md: "h-11 px-5 text-sm", lg: "h-13 px-7 text-[15px]" };

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

export function Button({ variant, size, className = "", ...props }: ComponentProps<"button"> & { variant?: Variant; size?: Size }) {
  return <button className={buttonClass(variant, size, className)} {...props} />;
}

export function ButtonLink({ variant, size, className = "", ...props }: ComponentProps<typeof Link> & { variant?: Variant; size?: Size }) {
  return <Link className={buttonClass(variant, size, className)} {...props} />;
}
