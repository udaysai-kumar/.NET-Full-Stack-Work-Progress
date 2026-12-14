"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Required = Required;
exports.validateRequiredProperties = validateRequiredProperties;
const requiredFieldsMap = new Map();
function Required(target, propertyKey) {
    const constructor = target.constructor;
    const existingFields = requiredFieldsMap.get(constructor) ?? [];
    existingFields.push(propertyKey);
    requiredFieldsMap.set(constructor, existingFields);
}
function validateRequiredProperties(instance) {
    const constructor = instance.constructor;
    let requiredFields = [];
    // Walk prototype chain so subclasses (e.g., Manager) inherit Employee's @Required fields
    let currentProto = Object.getPrototypeOf(instance);
    while (currentProto && currentProto !== Object.prototype) {
        const fields = requiredFieldsMap.get(currentProto.constructor) ?? [];
        requiredFields = [...fields, ...requiredFields];
        currentProto = Object.getPrototypeOf(currentProto);
    }
    const record = instance;
    let isValid = true;
    for (const field of requiredFields) {
        const value = record[field];
        const isEmptyString = typeof value === "string" && value.trim() === "";
        if (value === undefined || value === null || isEmptyString) {
            console.log(`[Validation Error] ${constructor.name}.${field} is required and cannot be empty.`);
            isValid = false;
        }
        else {
            console.log(`[Validation Passed] ${constructor.name}.${field} = "${String(value)}"`);
        }
    }
    return isValid;
}
