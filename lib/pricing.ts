export const PRICING: Record<number, number> = {
  1: 20,
  2: 24,
  3: 28,
  4: 32,
};

export const MAX_DOGS = 4;

export function getPrice(dogs: number): number | null {
  if (dogs < 1 || dogs > MAX_DOGS) return null;
  return PRICING[dogs];
}

export function formatPrice(dogs: number): string {
  const price = getPrice(dogs);
  if (!price) return "Contact us";
  return `$${price}/week`;
}
