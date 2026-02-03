export const formatNumber = (num: number): string => {
  if (num < 10000) {
    return num.toLocaleString();
  }

  const units = ["", "K", "M", "B", "T"];
  let unitIndex = 0;
  let scaled = num;

  while (scaled >= 1000 && unitIndex < units.length - 1) {
    scaled /= 1000;
    unitIndex++;
  }

  const formatted = scaled % 1 === 0 ? scaled.toFixed(0) : scaled.toFixed(1);
  return `${formatted}${units[unitIndex]}`;
};
