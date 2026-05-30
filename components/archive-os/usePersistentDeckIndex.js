"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

function normalizeIndex(index, totalItems) {
  if (!Number.isInteger(index) || totalItems <= 0) return 0;
  if (index < 0) return 0;
  if (index >= totalItems) return totalItems - 1;
  return index;
}

function readSavedIndex(storageKey, totalItems, fallbackIndex) {
  if (typeof window === "undefined" || !storageKey) {
    return normalizeIndex(fallbackIndex, totalItems);
  }

  try {
    const savedIndex = window.sessionStorage.getItem(storageKey);
    if (savedIndex !== null) {
      const parsedIndex = Number.parseInt(savedIndex, 10);
      if (
        Number.isInteger(parsedIndex) &&
        parsedIndex >= 0 &&
        parsedIndex < totalItems
      ) {
        return parsedIndex;
      }
    }
  } catch {
    // Storage can be unavailable; the deck should still work normally.
  }

  return normalizeIndex(fallbackIndex, totalItems);
}

export default function usePersistentDeckIndex(
  storageKey,
  totalItems,
  defaultIndex = 0
) {
  const [isRestored, setIsRestored] = useState(false);
  const [activeIndex, setActiveIndexState] = useState(() =>
    normalizeIndex(defaultIndex, totalItems)
  );

  const normalize = useCallback(
    (index) => normalizeIndex(index, totalItems),
    [totalItems]
  );

  const persistActiveIndex = useCallback(
    (index) => {
      if (typeof window === "undefined" || !storageKey || totalItems <= 0) {
        return;
      }

      try {
        window.sessionStorage.setItem(storageKey, String(normalize(index)));
      } catch {
        // Ignore storage failures; interaction state remains local.
      }
    },
    [normalize, storageKey, totalItems]
  );

  const setActiveIndex = useCallback(
    (value) => {
      setActiveIndexState((currentIndex) =>
        normalize(
          typeof value === "function" ? value(currentIndex) : value
        )
      );
    },
    [normalize]
  );

  useEffect(() => {
    setActiveIndexState(
      readSavedIndex(storageKey, totalItems, defaultIndex)
    );
    setIsRestored(true);
  }, [defaultIndex, storageKey, totalItems]);

  useEffect(() => {
    if (!isRestored) return;
    persistActiveIndex(activeIndex);
  }, [activeIndex, isRestored, persistActiveIndex]);

  return useMemo(
    () => ({
      activeIndex,
      isRestored,
      persistActiveIndex,
      setActiveIndex
    }),
    [activeIndex, isRestored, persistActiveIndex, setActiveIndex]
  );
}
