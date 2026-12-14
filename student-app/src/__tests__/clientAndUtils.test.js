import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { getFullImageUrl } from '../api/client';
import { copyText } from '../utils/clipboard';
import { getDevicesForDepartmentAndStream } from '../constants/referenceCatalog';

describe('getFullImageUrl', () => {
  it('returns empty string for falsy paths and keeps full URLs unchanged', () => {
    expect(getFullImageUrl('')).toBe('');
    expect(getFullImageUrl(null)).toBe('');
    expect(getFullImageUrl('https://cdn.example.com/a.jpg')).toBe('https://cdn.example.com/a.jpg');
    expect(getFullImageUrl('http://localhost:5000/uploads/a.jpg')).toBe('http://localhost:5000/uploads/a.jpg');
  });

  it('normalizes relative upload paths without double slashes', () => {
    expect(getFullImageUrl('/uploads/fault.jpg')).toMatch(/^https?:\/\/[^/]+\/uploads\/fault\.jpg$/);
    expect(getFullImageUrl('uploads/fault.jpg')).toMatch(/^https?:\/\/[^/]+\/uploads\/fault\.jpg$/);
    expect(getFullImageUrl('/uploads/fault.jpg')).not.toContain('//uploads');
  });
});

describe('copyText', () => {
  const originalClipboard = navigator.clipboard;
  const originalExecCommand = document.execCommand;

  beforeEach(() => {
    document.execCommand = vi.fn().mockReturnValue(true);
  });

  afterEach(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: originalClipboard,
      configurable: true,
    });
    document.execCommand = originalExecCommand;
  });

  it('returns false when text is empty', async () => {
    await expect(copyText('')).resolves.toBe(false);
  });

  it('uses navigator.clipboard.writeText when available', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    await expect(copyText('ticket-123')).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith('ticket-123');
  });

  it('falls back cleanly to execCommand when Clipboard API rejects', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('NotAllowedError'));
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    await expect(copyText('ticket-456')).resolves.toBe(true);
    expect(document.execCommand).toHaveBeenCalledWith('copy');
  });
});

describe('getDevicesForDepartmentAndStream', () => {
  it('returns deduplicated grouped equipment options and common room facilities', () => {
    const catalog = getDevicesForDepartmentAndStream(
      'Computer Science & Engineering (CSE)',
      'Artificial Intelligence & Machine Learning (AI & ML)'
    );

    expect(catalog.groups).toHaveLength(2);
    const branchValues = catalog.groups[0].options.map((o) => o.value);
    expect(new Set(branchValues).size).toBe(branchValues.length);
    expect(branchValues).toContain('GPU Deep Learning Workstation (NVIDIA / CUDA)');
    expect(catalog.otherOption.value).toBe('OTHER_DEVICE');
  });
});
