import assets from "../../lib/image-assets.json";
import { imageSource } from "../../lib/images";
export default function ResponsiveImage({ src, sizes, loading, ...props }) {
  const asset = assets[src];
  return <img {...props} src={imageSource(src)}
    srcSet={asset?.variants.map(option => `${option.url} ${option.width}w`).join(", ")}
    sizes={asset ? sizes : undefined} width={asset?.width} height={asset?.height}
    loading={loading} decoding="async" />;
}
