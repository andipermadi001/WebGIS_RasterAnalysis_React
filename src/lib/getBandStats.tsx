export function getBandStats(
  bandValues2D: Float32Array[],
  noDataValue?: number
): { min: number; max: number } {
  let min = Infinity;
  let max = -Infinity;

  for (const rowObj of bandValues2D) {
    for (const key in rowObj) {
      const val = rowObj[key];
      if (
        typeof val === "number" &&
        !isNaN(val) &&
        val !== null &&
        val !== undefined &&
        val !== noDataValue
      ) {
        if (val < min) min = val;
        if (val > max) max = val;
      }
    }
  }

  return { min, max };
}
