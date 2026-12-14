export function LogClass<T extends new (...args: any[]) => object>(
  constructor: T
): void {
  console.log(`[Class Decorator] Class decorated: ${constructor.name}`);
}