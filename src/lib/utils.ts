import { format, formatDistanceToNow } from "date-fns";
import { tr } from "date-fns/locale";

export function formatDate(date: string): string {
  return format(new Date(date), "d MMMM yyyy", { locale: tr });
}

export function formatDateShort(date: string): string {
  return format(new Date(date), "d MMM yyyy", { locale: tr });
}

export function timeAgo(date: string): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true, locale: tr });
}

export function estimateReadingTime(text: string): number {
  const wordsPerMinute = 200;
  const words = text.split(/\s+/).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export function portableTextToPlainText(blocks: unknown[]): string {
  if (!blocks || !Array.isArray(blocks)) return "";
  return blocks
    .filter((block: unknown) => {
      const b = block as { _type?: string };
      return b._type === "block";
    })
    .map((block: unknown) => {
      const b = block as { children?: { text?: string }[] };
      return (b.children || []).map((child) => child.text || "").join("");
    })
    .join("\n\n");
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
