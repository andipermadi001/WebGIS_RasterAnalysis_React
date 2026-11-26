// // components/LayerDebugPanel.tsx - Untuk debugging
// import React from "react";
// import { useMap } from "react-leaflet";
// import { useLayerStore } from "../../../../store/useLayerStore";

// const LayerDebugPanel: React.FC = () => {
//   const map = useMap();
//   const { layerGroup, activeLayer, layers } = useLayerStore();

//   const debugInfo = () => {
//     console.log("=== 🐛 LAYER DEBUG INFO ===");
//     console.log("Active Layer:", activeLayer);
//     console.log("LayerGroup exists:", !!layerGroup);

//     if (layerGroup) {
//       console.log("Layers in group:", layerGroup.getLayers().length);
//       console.log("LayerGroup in map:", map.hasLayer(layerGroup));
//     }

//     console.log(
//       "Layers in store:",
//       Object.keys(layers).filter((key) => layers[key as keyof typeof layers])
//     );
//     console.log("Total layers in map:", Object.keys(map.hasLayer).length);
//     console.log("=== END DEBUG ===");
//   };

//   const forceRefresh = () => {
//     map.invalidateSize();
//     console.log("🔄 Map refreshed");
//   };

//   return (
//     <div className="leaflet-top leaflet-right">
//       <div className="leaflet-control leaflet-bar">
//         <button
//           onClick={debugInfo}
//           title="Debug Layers"
//           style={{ padding: "8px", fontSize: "18px" }}
//         >
//           🐛
//         </button>
//         <button
//           onClick={forceRefresh}
//           title="Refresh Map"
//           style={{ padding: "8px", fontSize: "18px" }}
//         >
//           🔄
//         </button>
//       </div>
//     </div>
//   );
// };

// export default LayerDebugPanel;
