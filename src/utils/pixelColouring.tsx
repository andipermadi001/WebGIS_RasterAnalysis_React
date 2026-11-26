import chroma from "chroma-js";

export const getChromaScale = (labelColor: "ndbi" | "nddi" | "default") => {
  switch (labelColor) {
    case "ndbi":
      return chroma
        .scale(["#d2b48c", "#8b4513", "#ffff00", "#ff0000"])
        .mode("lab")
        .domain([0, 1]);
    case "nddi":
      return chroma
        .scale(["#004d00", "#00ff00", "#ffff00", "#ff0000"])
        .mode("lab")
        .domain([0, 1]);
    default:
      return chroma.scale("Viridis").domain([0, 1]);
  }
};
