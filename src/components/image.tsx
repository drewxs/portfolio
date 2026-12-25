import { ImageProps, getImageProps } from "next/image";

// getImageProps avoids shipping next/image's client component.
export const Img = (props: ImageProps) => {
  const { props: img } = getImageProps({ quality: 100, ...props });

  // eslint-disable-next-line @next/next/no-img-element
  return <img {...img} alt={props.alt} />;
};
