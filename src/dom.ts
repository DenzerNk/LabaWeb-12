type ElementConstructor<T extends Element> = abstract new (...args: never[]) => T;
export function requireElement<T extends Element>(
  selector: string,
  expectedType: ElementConstructor<T>,
  root: ParentNode = document,
): T {
  const element = root.querySelector(selector);
  if (!(element instanceof expectedType)) {
    throw new Error(`Не знайдено елемент ${selector} потрібного типу`);
  }
  return element;
}