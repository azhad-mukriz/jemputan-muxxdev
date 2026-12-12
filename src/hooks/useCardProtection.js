import { useEffect, useState } from 'react';

const EDITABLE_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT']);

function isEditableTarget(target) {
  if (!target || !target.tagName) return false;
  return EDITABLE_TAGS.has(target.tagName) || Boolean(target.isContentEditable);
}

/**
 * Frontend content-protection & anti-inspect deterrence hook for public card views.
 * - Blocks right-click context menu (while allowing typing inside RSVP inputs)
 * - Blocks DevTools / View Source / Save Page shortcuts (Windows + macOS)
 * - Blocks dragging artwork/images
 * - Detects docked browser DevTools via viewport delta on desktop viewports
 * - Cleans up all listeners and timers cleanly on unmount
 */
export default function useCardProtection(enabled = true) {
  const [devToolsDetected, setDevToolsDetected] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setDevToolsDetected(false);
      return undefined;
    }

    const handleContextMenu = (e) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    };

    const handleDragStart = (e) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    };

    const handleKeyDown = (e) => {
      const key = String(e.key || '').toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;

      // F12
      if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      // Ctrl+Shift+I / J / C  and  Cmd+Option+I / J / C
      if (
        (ctrlOrMeta && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) ||
        (e.metaKey && e.altKey && (key === 'i' || key === 'j' || key === 'c'))
      ) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      // Ctrl/Cmd + U (View Source) or Ctrl/Cmd + S (Save Page)
      if (ctrlOrMeta && !e.shiftKey && !e.altKey && (key === 'u' || key === 's')) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    const checkDevTools = () => {
      if (typeof window === 'undefined') return;
      // Only check docked DevTools delta on wide desktop viewports with conservative thresholds
      // to avoid false positives from Windows DPI scaling, bookmarks bars, or browser sidebars
      if (window.innerWidth < 900 || window.outerWidth === 0 || window.outerHeight === 0) {
        setDevToolsDetected(false);
        return;
      }
      const widthGap = window.outerWidth - window.innerWidth;
      const heightGap = window.outerHeight - window.innerHeight;
      const isOpen = widthGap > 340 || heightGap > 340;
      setDevToolsDetected(isOpen);
    };

    document.addEventListener('contextmenu', handleContextMenu, true);
    document.addEventListener('dragstart', handleDragStart, true);
    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('resize', checkDevTools);
    checkDevTools();
    const timer = window.setInterval(checkDevTools, 1200);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu, true);
      document.removeEventListener('dragstart', handleDragStart, true);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('resize', checkDevTools);
      window.clearInterval(timer);
      setDevToolsDetected(false);
    };
  }, [enabled]);

  return { devToolsDetected };
}
