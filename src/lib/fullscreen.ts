import { useState, useEffect } from 'react';

/**
 * Safely lock mobile/tablet screen orientation to landscape.
 * Standardized across W3C Screen Orientation API and legacy vendor prefixes.
 */
export async function lockLandscapeOrientation(): Promise<boolean> {
  if (typeof window === 'undefined' || typeof screen === 'undefined') return false;

  try {
    const orientation = (screen.orientation || (screen as any).mozOrientation || (screen as any).msOrientation) as any;
    if (orientation && typeof orientation.lock === 'function') {
      await orientation.lock('landscape');
      return true;
    } else if ((screen as any).lockOrientation) {
      return !!(screen as any).lockOrientation('landscape');
    } else if ((screen as any).webkitLockOrientation) {
      return !!(screen as any).webkitLockOrientation('landscape');
    } else if ((screen as any).mozLockOrientation) {
      return !!(screen as any).mozLockOrientation('landscape');
    } else if ((screen as any).msLockOrientation) {
      return !!(screen as any).msLockOrientation('landscape');
    }
  } catch {
    // Silently handle platforms (e.g. desktop browsers, iOS Safari) that don't allow or support lock
  }
  return false;
}

/**
 * Safely unlock screen orientation to allow natural device rotation.
 */
export function unlockScreenOrientation(): void {
  if (typeof window === 'undefined' || typeof screen === 'undefined') return;

  try {
    const orientation = (screen.orientation || (screen as any).mozOrientation || (screen as any).msOrientation) as any;
    if (orientation && typeof orientation.unlock === 'function') {
      orientation.unlock();
    } else if ((screen as any).unlockOrientation) {
      (screen as any).unlockOrientation();
    } else if ((screen as any).webkitUnlockOrientation) {
      (screen as any).webkitUnlockOrientation();
    } else if ((screen as any).mozUnlockOrientation) {
      (screen as any).mozUnlockOrientation();
    } else if ((screen as any).msUnlockOrientation) {
      (screen as any).msUnlockOrientation();
    }
  } catch {
    // Ignore unlock errors safely
  }
}

export function useFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return !!(document.fullscreenElement || (document as any).webkitFullscreenElement);
  });

  useEffect(() => {
    const handleFullscreenChange = () => {
      const active = !!(document.fullscreenElement || (document as any).webkitFullscreenElement);
      setIsFullscreen(active);
      if (active) {
        lockLandscapeOrientation().catch(() => {});
      } else {
        unlockScreenOrientation();
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      const isFs = !!(document.fullscreenElement || (document as any).webkitFullscreenElement);
      if (!isFs) {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        } else if ((document.documentElement as any).webkitRequestFullscreen) {
          await (document.documentElement as any).webkitRequestFullscreen();
        }
        // Force landscape orientation right after entering fullscreen
        await lockLandscapeOrientation();
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if ((document as any).webkitExitFullscreen) {
          await (document as any).webkitExitFullscreen();
        }
        unlockScreenOrientation();
      }
    } catch {
      // Ignore fullscreen gesture rejections safely
    }
  };

  return {
    isFullscreen,
    toggleFullscreen,
    lockLandscape: lockLandscapeOrientation,
    unlockOrientation: unlockScreenOrientation,
  };
}
