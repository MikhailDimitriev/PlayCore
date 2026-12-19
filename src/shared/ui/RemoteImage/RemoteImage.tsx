import { useEffect, useState } from "react";
import type { ImgHTMLAttributes } from "react";

const FALLBACK_IMAGE = "/image-fallback.svg";

type RemoteImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "onError">;

const RemoteImage = ({ src, ...props }: RemoteImageProps) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <img
      alt=""
      {...props}
      src={failed || !src ? FALLBACK_IMAGE : src}
      onError={() => setFailed(true)}
    />
  );
};

export { RemoteImage };
