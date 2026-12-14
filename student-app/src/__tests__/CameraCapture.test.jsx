import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import CameraCapture from '../components/CameraCapture';

describe('CameraCapture', () => {
  const originalMediaDevices = navigator.mediaDevices;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    Object.defineProperty(navigator, 'mediaDevices', {
      value: originalMediaDevices,
      configurable: true,
    });
  });

  it('shows clear permission error when camera access is denied', async () => {
    const err = new Error('Permission denied');
    err.name = 'NotAllowedError';
    Object.defineProperty(navigator, 'mediaDevices', {
      value: { getUserMedia: vi.fn().mockRejectedValue(err) },
      configurable: true,
    });

    render(
      <CameraCapture
        photoFile={null}
        photoPreview={null}
        onPhotoCaptured={vi.fn()}
        onPhotoRemoved={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Start live camera' }));

    await waitFor(() => {
      expect(screen.getByText('Camera unavailable')).toBeInTheDocument();
    });
    expect(screen.getByText(/Camera permission was denied/i)).toBeInTheDocument();
  });

  it('shows an error instead of freezing if canvas.toBlob returns null', async () => {
    const mockStop = vi.fn();
    Object.defineProperty(navigator, 'mediaDevices', {
      value: {
        getUserMedia: vi.fn().mockResolvedValue({
          getTracks: () => [{ stop: mockStop }],
        }),
        enumerateDevices: vi.fn().mockResolvedValue([]),
      },
      configurable: true,
    });

    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
    const getContextSpy = vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
      drawImage: vi.fn(),
    });
    const toBlobSpy = vi
      .spyOn(HTMLCanvasElement.prototype, 'toBlob')
      .mockImplementation((cb) => cb(null));

    const onPhotoCaptured = vi.fn();
    const { container } = render(
      <CameraCapture
        photoFile={null}
        photoPreview={null}
        onPhotoCaptured={onPhotoCaptured}
        onPhotoRemoved={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Start live camera' }));

    const video = await waitFor(() => container.querySelector('video'));
    fireEvent(video, new Event('canplay'));

    const shutter = await waitFor(() => screen.getByRole('button', { name: 'Take photo' }));
    expect(shutter).not.toBeDisabled();
    fireEvent.click(shutter);

    await waitFor(() => {
      expect(screen.getByText(/Could not capture photo from camera/i)).toBeInTheDocument();
    });
    expect(onPhotoCaptured).not.toHaveBeenCalled();

    getContextSpy.mockRestore();
    toBlobSpy.mockRestore();
  });

  it('cancels pending shutter timer if stopped before 120ms completes', async () => {
    const mockStop = vi.fn();
    Object.defineProperty(navigator, 'mediaDevices', {
      value: {
        getUserMedia: vi.fn().mockResolvedValue({
          getTracks: () => [{ stop: mockStop }],
        }),
        enumerateDevices: vi.fn().mockResolvedValue([]),
      },
      configurable: true,
    });

    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
    const getContextSpy = vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
      drawImage: vi.fn(),
    });
    const toBlobSpy = vi.spyOn(HTMLCanvasElement.prototype, 'toBlob');

    const onPhotoCaptured = vi.fn();
    const { container } = render(
      <CameraCapture
        photoFile={null}
        photoPreview={null}
        onPhotoCaptured={onPhotoCaptured}
        onPhotoRemoved={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Start live camera' }));
    const video = await waitFor(() => container.querySelector('video'));
    fireEvent(video, new Event('canplay'));

    const shutter = await waitFor(() => screen.getByRole('button', { name: 'Take photo' }));
    fireEvent.click(shutter);
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

    await new Promise((r) => setTimeout(r, 160));
    expect(toBlobSpy).not.toHaveBeenCalled();
    expect(onPhotoCaptured).not.toHaveBeenCalled();

    getContextSpy.mockRestore();
    toBlobSpy.mockRestore();
  });
});
