export function seedRandom(seed: number) {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

export function formatDateTime(iso: string) {
  const date = new Date(iso);
  return date.toLocaleString("pt-BR", {
    dateStyle: "medium",
    timeStyle: "short"
  });
}

export function formatImpact(value: number) {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value}`;
}
