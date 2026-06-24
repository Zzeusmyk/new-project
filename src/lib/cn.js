/**
 * cn — tiny classNames joiner.
 * Filters out falsy values so you can do conditional classes:
 *   cn("base", isActive && "active", disabled && "opacity-50")
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
