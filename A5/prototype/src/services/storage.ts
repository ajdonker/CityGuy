const STORAGE_PREFIX = "city-guy:";

export function loadData<T>(key: string, defaultValue: T): T {
  try {
    const storedValue = localStorage.getItem(STORAGE_PREFIX + key);

    if (!storedValue) {
      return defaultValue;
    }

    return JSON.parse(storedValue) as T;
  } catch (error) {
    console.error("Failed to load data:", error);
    return defaultValue;
  }
}

export function saveData<T>(key: string, value: T): void {
  localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
}

export function removeData(key: string): void {
  localStorage.removeItem(STORAGE_PREFIX + key);
}

export function resetPrototype(): void {
  const keysToRemove: string[] = [];

  for (let index = 0; index < localStorage.length; index++) {
    const key = localStorage.key(index);

    if (key?.startsWith("city-guy:")) {
      keysToRemove.push(key);
    }
  }

  keysToRemove.forEach((key) => {
    localStorage.removeItem(key);
  });
}
