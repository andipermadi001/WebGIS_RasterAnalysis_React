import { fromArrayBuffer } from "geotiff";
import { transform } from "ol/proj";
import ImageLayer from "ol/layer/Image";
import ImageStatic from "ol/source/ImageStatic";
import { LoadedRaster, RasterItem } from "../types/rasterTypes";
import { getChromaScale } from "../utils/pixelColouring";
import { canvasToBlob } from "../utils/canvasToBlob";

export async function loadRasterLayer(item: RasterItem): Promise<LoadedRaster> {
  const response = await fetch(item.url);
  if (!response.ok) throw new Error("Failed fetch: " + item.url);

  const arrayBuffer = await response.arrayBuffer();
  const tiff = await fromArrayBuffer(arrayBuffer);
  const image = await tiff.getImage();
  const rasterData = await image.readRasters({ interleave: true });
  const width = image.getWidth();
  const height = image.getHeight();
  const bbox = image.getBoundingBox();

  const [minX, minY] = transform([bbox[0], bbox[1]], "EPSG:4326", "EPSG:3857");
  const [maxX, maxY] = transform([bbox[2], bbox[3]], "EPSG:4326", "EPSG:3857");

  const extent = [minX, minY, maxX, maxY] as [number, number, number, number];

  // hitung min/max
  let min = Infinity,
    max = -Infinity;

  rasterData.forEach((v) => {
    if (!isNaN(v as number)) {
      min = Math.min(min, v as number);
      max = Math.max(max, v as number);
    }
  });

  // render canvas

  const scale = getChromaScale(item.color);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d")!;
  const imgData = ctx.createImageData(width, height);

  rasterData.forEach((val, i) => {
    const idx = i * 4;
    if (isNaN(val as number)) {
      imgData.data[idx + 3] = 0;
      return;
    }

    const t = ((val as number) - min) / (max - min);
    const [r, g, b] = scale(t).rgb();

    imgData.data[idx] = r;
    imgData.data[idx + 1] = g;
    imgData.data[idx + 2] = b;
    imgData.data[idx + 3] = 255;
  });

  ctx.putImageData(imgData, 0, 0);

  const blobUrl = URL.createObjectURL(await canvasToBlob(canvas));

  const layer = new ImageLayer({
    source: new ImageStatic({
      url: blobUrl,
      imageExtent: extent,
      projection: "EPSG:3857",
    }),
    visible: true,
  });

  return {
    layer,
    name: item.name,
    min,
    max,
    scale,
    extent,
  };
}
