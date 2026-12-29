import assets from "../../lib/image-assets.json";
import { imageSource, imageSrcSet } from "../../lib/images";
export default function ResponsiveImage({ src, sizes, loading, ...props }) {
  const asset = assets[src];
  return <img {...props} src={imageSource(src)}
    srcSet={imageSrcSet(src)}
    sizes={asset ? sizes : undefined} width={asset?.width || props.width} height={asset?.height || props.height}
    loading={loading} decoding="async" />;
}
