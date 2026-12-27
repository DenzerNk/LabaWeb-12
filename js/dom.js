export function requireElement(selector, expectedType, root = document) {
    const element = root.querySelector(selector);
    if (!(element instanceof expectedType)) {
        throw new Error(`Не знайдено елемент ${selector} потрібного типу`);
    }
    return element;
}
//# sourceMappingURL=dom.js.map