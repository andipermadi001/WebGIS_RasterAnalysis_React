// types/georaster.d.ts - TAMBAHKIN width & height
declare module "georaster" {
  export type ParsedGeoRaster = {
    noDataValue?: number;
    rasterType?: string;
    numberOfRasters?: number;
    projection?: string;
    mins: number[];
    maxs: number[];
    xmin: number;
    xmax: number;
    ymin: number;
    ymax: number;
    pixelHeight: number;
    pixelWidth: number;
    width: number; // ✅ TAMBAH INI
    height: number; // ✅ TAMBAH INI
    values: number[][][];
    colorMap?: { [key: number]: string };
  };

  const parseGeoraster: (arrayBuffer: ArrayBuffer) => Promise<ParsedGeoRaster>;
  export default parseGeoraster;
}
