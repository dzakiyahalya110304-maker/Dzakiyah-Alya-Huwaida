
import React, { useState } from 'react';
import type { ImageFitMode, FallbackKind } from '../types/portfolio';
import { ProofFallback } from './ProofFallback';

interface ResilientImageProps {
  src?: string;
  alt?: string;
  className?: string;
  imageClassName?: string;
  fit?: ImageFitMode;
  fallbackKind?: FallbackKind;
  containerClass?: string;
  onClick?: () => void;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt = 'Project image',
  className = '',
  imageClassName = '',
  fit = 'cover',
  fallbackKind = 'generic',
  containerClass = '',
  onClick,
}) => {
  const [imageError, setImageError] = useState(false);

  const imageFitClass =
    fit === 'contain' ? 'object-contain' : 'object-cover';

  if (!src || imageError) {
    return (
      <div
        className={`${className} ${containerClass}`}
        onClick={onClick}
      >
        <ProofFallback
          kind={fallbackKind}
          containerClass="h-full w-full"
        />
      </div>
    );
  }

  return (
    <div
      className={`${className} ${containerClass} overflow-hidden`}
      onClick={onClick}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setImageError(true)}
        className={`${imageClassName} ${imageFitClass} h-full w-full`}
      />
    </div>
  );
};

export default ResilientImage;
