import { exportCSV, STORAGE_KEY } from '../../../frontend/src/features/expenses/services/storage';
import { setupTestEnvironment } from '../../shared/mocks/storage_mock';

describe('F-06 Security & Performance Checks', () => {
  let localStorageMock: any;
  let blobSpy: jest.Mock;

  beforeEach(() => {
    const env = setupTestEnvironment();
    localStorageMock = env.localStorageMock;

    blobSpy = jest.fn();
    const originalBlob = global.Blob;
    global.Blob = class extends originalBlob {
      constructor(content: any[], options: any) {
        super(content, options);
        blobSpy(content, options);
      }
    } as any;

    global.URL.createObjectURL = jest.fn().mockReturnValue('blob:http://localhost/mock-uuid');
    global.URL.revokeObjectURL = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('TC-SEC-06-01: Correctly escapes HTML/Script tags to prevent CSV Injection / XSS attacks', () => {
    const maliciousExpenses = [
      { id: '1', amount: 100.00, category: '<script>alert("XSS")</script>', date: '2026-06-12' },
      { id: '2', amount: 50.00, category: '=SUM(A1:A2)', date: '2026-06-12' } // Formula Injection check
    ];
    localStorageMock.setItem(STORAGE_KEY, JSON.stringify(maliciousExpenses));

    exportCSV();

    expect(blobSpy).toHaveBeenCalledTimes(1);
    const csvContent = blobSpy.mock.calls[0][0][0];
    const lines = csvContent.split('\n');

    // Formula and scripts should be encoded as standard text strings
    expect(lines[1]).toBe('2026-06-12,<script>alert("XSS")</script>,100.00');
    // Formula check
    expect(lines[2]).toBe('2026-06-12,=SUM(A1:A2),50.00');
  });

  test('TC-PERF-06-01: CSV execution takes less than 500ms for large dataset (1,000 items)', () => {
    // Generate 1,000 dummy entries
    const largeDataset = Array.from({ length: 1000 }, (_, i) => ({
      id: String(i),
      amount: 10.00,
      category: `Category ${i}`,
      date: '2026-06-14'
    }));
    localStorageMock.setItem(STORAGE_KEY, JSON.stringify(largeDataset));

    const startTime = performance.now();
    exportCSV();
    const endTime = performance.now();

    const duration = endTime - startTime;
    expect(duration).toBeLessThan(500); // Must execute under 500ms
  });
});
