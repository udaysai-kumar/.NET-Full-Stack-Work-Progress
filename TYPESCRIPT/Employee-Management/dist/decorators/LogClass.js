"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogClass = LogClass;
function LogClass(constructor) {
    console.log(`[Class Decorator] Class decorated: ${constructor.name}`);
}
