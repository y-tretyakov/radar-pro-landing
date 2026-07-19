type ClassValue = string | number | boolean | null | undefined | ClassValue[] | { [key: string]: boolean | null | undefined };

export function cn(...args: ClassValue[]): string {
  const classes: string[] = [];

  for (const arg of args) {
    if (!arg) continue;

    if (typeof arg === 'string' || typeof arg === 'number') {
      classes.push(String(arg));
      continue;
    }

    if (Array.isArray(arg)) {
      const nested = cn(...arg);
      if (nested) classes.push(nested);
      continue;
    }

    if (typeof arg === 'object') {
      for (const key of Object.keys(arg)) {
        if (arg[key]) classes.push(key);
      }
    }
  }

  return classes.join(' ');
}
