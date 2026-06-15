import { exportCSV, getExpenses, saveExpenses, STORAGE_KEY } from '../../../frontend/src/features/expenses/services/storage';
import { setupTestEnvironment } from '../../shared/mocks/storage_mock';
import testData from '../test-data/test_data.json';

describe('F-06 Integration Tests - Storage & CSV Serializer', () => {
  let localStorageMock: any;
  let blobSpy: jest.Mock;
  let createObjectURLMock: jest.Mock;
  let revokeObjectURLMock: jest.Mock;
  let clickSpy: jest.Mock;

  beforeEach(() => {
    // Setup test environment (localStorage and dispatch event)
    const env = setupTestEnvironment();
    localStorageMock = env.localStorageMock;

    // Spy on Blob constructor
    blobSpy = jest.fn();
    const originalBlob = global.Blob;
    global.Blob = class extends originalBlob {
      constructor(content: any[], options: any) {
        super(content, options);
        blobSpy(content, options);
      }
    } as any;

    // Mock URL object methods
    createObjectURLMock = jest.fn().mockReturnValue('blob:http://localhost/mock-uuid');
    revokeObjectURLMock = jest.fn();
    global.URL.createObjectURL = createObjectURLMock;
    global.URL.revokeObjectURL = revokeObjectURLMock;

    // Spy on anchor click
    clickSpy = jest.fn();
    const originalCreateElement = document.createElement.bind(document);
    jest.spyOn(document, 'createElement').mockImplementation((tagName: string) => {
      const element = originalCreateElement(tagName);
      if (tagName === 'a') {
        element.click = clickSpy;
      }
      return element;
    });

    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  test('TC-INT-06-01: Serialises multiple expenses correctly and initiates download', () => {
    localStorageMock.setItem(STORAGE_KEY, JSON.stringify(testData.multiCategoryExpenses));
    
    exportCSV();

    // Verify Blob creation content
    expect(blobSpy).toHaveBeenCalledTimes(1);
    const [csvContentArray] = blobSpy.mock.calls[0];
    const csvContent = csvContentArray[0];

    // Assert CSV schema and content
    const lines = csvContent.split('\n');
    expect(lines[0]).toBe('date,category,amount');
    expect(lines[1]).toBe('2026-06-12,Food,100.00');
    expect(lines[2]).toBe('2026-06-14,Travel,150.00');
    expect(lines[3]).toBe('2026-05-01,Utilities,200.00');
    expect(lines.length).toBe(4);

    // Verify anchor click
    expect(clickSpy).toHaveBeenCalledTimes(1);
    
    // Fast forward to verify revocation of blob URL
    jest.advanceTimersByTime(100);
    expect(revokeObjectURLMock).toHaveBeenCalledWith('blob:http://localhost/mock-uuid');
  });

  test('TC-INT-06-02: Escapes categories with commas or quotes correctly per RFC 4180', () => {
    localStorageMock.setItem(STORAGE_KEY, JSON.stringify(testData.mixedEdgeCaseExpenses));
    
    exportCSV();

    expect(blobSpy).toHaveBeenCalledTimes(1);
    const csvContent = blobSpy.mock.calls[0][0][0];
    const lines = csvContent.split('\n');

    expect(lines[0]).toBe('date,category,amount');
    // "Food, Drinks" has comma -> wrapped in quotes
    expect(lines[1]).toBe('2026-06-14,"Food, Drinks",150.00');
    // "She said \"yes\"" has double quotes -> internal quotes doubled, wrapped in quotes
    expect(lines[2]).toBe('2026-06-15,"She said ""yes""",50.00');
  });
});
