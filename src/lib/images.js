import assets from "./image-assets.json";
export function imageSource(src, width = 720) {
  const options = assets[src]?.variants;
  return options ? (options.find(option => option.width >= width) || options.at(-1)).url : src;
}
