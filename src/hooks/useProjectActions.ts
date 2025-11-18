import { useCallback } from 'react';

export interface ProjectActions {
  openGithub: (url: string) => void;
  openLiveDemo: (url: string) => void;
}

/**
 * Custom hook for handling project-related actions
 * @returns Object with action handlers
 */
export function useProjectActions(): ProjectActions {
  const openGithub = useCallback((url: string) => {
    if (url && url !== '#') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }, []);

  const openLiveDemo = useCallback((url: string) => {
    if (url && url !== '#') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }, []);

  return {
    openGithub,
    openLiveDemo
  };
}