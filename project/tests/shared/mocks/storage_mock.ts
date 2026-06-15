export class LocalStorageMock {
  private store: Record<string, string> = {};

  clear(): void {
    this.store = {};
  }

  getItem(key: string): string | null {
    return this.store[key] || null;
  }

  setItem(key: string, value: string): void {
    this.store[key] = String(value);
  }

  removeItem(key: string): void {
    delete this.store[key];
  }
}

export function setupTestEnvironment(): {
  localStorageMock: LocalStorageMock;
  dispatchEventSpy: jest.Mock;
} {
  const localStorageMock = new LocalStorageMock();
  const dispatchEventSpy = jest.fn();

  Object.defineProperty(global, 'localStorage', {
    value: localStorageMock,
    writable: true,
  });

  Object.defineProperty(global, 'window', {
    value: {
      dispatchEvent: dispatchEventSpy,
    },
    writable: true,
  });

  (global as any).CustomEvent = class {
    type: string;
    constructor(type: string) {
      this.type = type;
    }
  };

  return {
    localStorageMock,
    dispatchEventSpy,
  };
}
