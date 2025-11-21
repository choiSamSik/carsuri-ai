type PruneUndefined<T> = {
  [K in keyof T]: T[K] extends object ? PruneUndefined<T[K]> : T[K];
};

export function pruneUndefined<T extends object>(obj: T): PruneUndefined<T> {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    if (value !== undefined) {
      acc[key as keyof T] = value && typeof value === 'object' ? pruneUndefined(value) : value;
    }
    return acc;
  }, {} as T);
}
