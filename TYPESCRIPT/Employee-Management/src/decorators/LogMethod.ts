export function LogMethod(
  _target: object,
  propertyKey: string,
  descriptor: PropertyDescriptor
): PropertyDescriptor {
  const originalMethod = descriptor.value;

  descriptor.value = function (this: unknown, ...args: unknown[]): unknown {
    console.log(`[Method Decorator] Executing method: ${propertyKey}()`);
    const result = originalMethod.apply(this, args);
    console.log(`[Method Decorator] Completed method: ${propertyKey}()`);
    return result;
  };

  return descriptor;
}