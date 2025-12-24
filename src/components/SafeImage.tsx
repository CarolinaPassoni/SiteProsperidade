import React, { useMemo, useState } from 'react';

type Props = {
  src: string;
  alt: string;
  className?: string;
  fallbackSrc?: string;
  loading?: 'eager' | 'lazy';
};

/**
 * <SafeImage /> evita “cards pretos” quando uma imagem externa é bloqueada/fora do ar.
 * Se der erro, troca automaticamente para um fallback local.
 */
export const SafeImage: React.FC<Props> = ({
  src,
  alt,
  className,
  fallbackSrc = `${import.meta.env.BASE_URL || '/'}favicon.svg`,
  loading = 'lazy',
}) => {
  const initial = useMemo(() => src || fallbackSrc, [src, fallbackSrc]);
  const [current, setCurrent] = useState(initial);

  return (
    <img
      src={current}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      onError={() => {
        if (current !== fallbackSrc) setCurrent(fallbackSrc);
      }}
    />
  );
};
