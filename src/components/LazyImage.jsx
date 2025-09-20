import React from 'react';
import { useLazyLoad } from '../hooks/useLazyLoad';
import './LazyImage.css';

const LazyImage = ({ src, alt, className, placeholder, ...props }) => {
  const { imgRef, isLoaded, isInView, handleLoad } = useLazyLoad();

  return (
    <div ref={imgRef} className={`lazy-image-container ${className || ''}`} {...props}>
      {!isLoaded && (
        <div className="image-placeholder">
          {placeholder || (
            <div className="placeholder-shimmer">
              <div className="shimmer-line"></div>
              <div className="shimmer-line"></div>
              <div className="shimmer-line"></div>
            </div>
          )}
        </div>
      )}
      {isInView && (
        <img
          src={src}
          alt={alt}
          onLoad={handleLoad}
          className={`lazy-image ${isLoaded ? 'loaded' : 'loading'}`}
          loading="lazy"
        />
      )}
    </div>
  );
};

export default LazyImage;
