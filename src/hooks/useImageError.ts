import { useState, useCallback } from 'react';

/**
 * Custom hook for handling image loading errors with fallback
 * @param fallbackSrc - The fallback image source URL
 * @returns Object with error state and error handler
 */
export function useImageError(fallbackSrc: string) {
  const [hasError, setHasError] = useState(false);
  const [currentSrc, setCurrentSrc] = useState<string | null>(null);

  const handleError = useCallback(() => {
    if (!hasError) {
      setHasError(true);
      setCurrentSrc(fallbackSrc);
    }
  }, [hasError, fallbackSrc]);

  const resetError = useCallback(() => {
    setHasError(false);
    setCurrentSrc(null);
  }, []);

  return {
    hasError,
    currentSrc,
    handleError,
    resetError,
    effectiveSrc: hasError ? fallbackSrc : currentSrc
  };
}