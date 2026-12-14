"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogMethod = LogMethod;
function LogMethod(_target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log(`[Method Decorator] Executing method: ${propertyKey}()`);
        const result = originalMethod.apply(this, args);
        console.log(`[Method Decorator] Completed method: ${propertyKey}()`);
        return result;
    };
    return descriptor;
}
