const requiredFieldsMap = new Map<Function, string[]>();

export function Required(target: object, propertyKey: string): void {
  const constructor = target.constructor;
  const existingFields = requiredFieldsMap.get(constructor) ?? [];
  existingFields.push(propertyKey);
  requiredFieldsMap.set(constructor, existingFields);
}

export function validateRequiredProperties(instance: object): boolean {
  const constructor = instance.constructor;
  let requiredFields: string[] = [];

  // Walk prototype chain so subclasses (e.g., Manager) inherit Employee's @Required fields
  let currentProto: object | null = Object.getPrototypeOf(instance);
  while (currentProto && currentProto !== Object.prototype) {
    const fields = requiredFieldsMap.get(currentProto.constructor) ?? [];
    requiredFields = [...fields, ...requiredFields];
    currentProto = Object.getPrototypeOf(currentProto);
  }

  const record = instance as Record<string, unknown>;
  let isValid = true;

  for (const field of requiredFields) {
    const value = record[field];
    const isEmptyString = typeof value === "string" && value.trim() === "";

    if (value === undefined || value === null || isEmptyString) {
      console.log(
        `[Validation Error] ${constructor.name}.${field} is required and cannot be empty.`
      );
      isValid = false;
    } else {
      console.log(
        `[Validation Passed] ${constructor.name}.${field} = "${String(value)}"`
      );
    }
  }

  return isValid;
}