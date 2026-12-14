import { useState, useRef, useEffect, useCallback } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Camera,
  CheckCircle2,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Video,
  X,
} from 'lucide-react';

/**
 * CameraCapture Component
 * 
 * Exclusively Live Camera Capture.
 * Entirely eliminates file uploads, file pickers, and gallery selection.
 * Directly streams the device camera (webcam / mobile camera) via WebRTC getUserMedia,
 * frames the fault with an interactive viewfinder, and snaps a live photo.
 */
export default function CameraCapture({
  photoFile,
  photoPreview,
  onPhotoCaptured,
  onPhotoRemoved,
  error,
  hideHeader = false,
}) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const shutterTimerRef = useRef(null);

  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [cameraError, setCameraError] = useState(null);
  const [facingMode, setFacingMode] = useState('environment'); // 'environment' (back) or 'user' (front)
  const [hasMultipleCameras, setHasMultipleCameras] = useState(false);
  const [isCapturingFlash, setIsCapturingFlash] = useState(false);
  const [captureTime, setCaptureTime] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);

  // Stop camera stream tracks and pending shutter timer cleanly
  const stopCameraStream = useCallback(() => {
    if (shutterTimerRef.current) {
      clearTimeout(shutterTimerRef.current);
      shutterTimerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch (e) {
          console.warn('Error stopping camera track:', e);
        }
      });
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.onloadedmetadata = null;
      videoRef.current.oncanplay = null;
      videoRef.current.srcObject = null;
    }
    setIsCapturingFlash(false);
    setIsStreaming(false);
    setIsConnecting(false);
  }, []);

  // Check for multiple video input devices
  const checkVideoDevices = useCallback(async () => {
    try {
      if (navigator.mediaDevices?.enumerateDevices) {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const videoInputs = devices.filter((d) => d.kind === 'videoinput');
        setHasMultipleCameras(videoInputs.length > 1);
      }
    } catch (e) {
      console.warn('Could not enumerate video devices:', e);
    }
  }, []);

  // Effect to manage live camera stream when isCameraActive or facingMode changes
  useEffect(() => {
    let isCancelled = false;

    if (!isCameraActive) {
      stopCameraStream();
      return;
    }

    async function initCamera() {
      stopCameraStream();
      setCameraError(null);
      setIsStreaming(false);
      setIsConnecting(true);

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (!isCancelled) {
          setIsConnecting(false);
          setCameraError(
            'Live camera access is not supported by this browser. Please open in Chrome, Edge, Safari, or Firefox with camera permissions.'
          );
        }
        return;
      }

      try {
        const constraints = {
          video: {
            facingMode: { ideal: facingMode },
            width: { ideal: 1920, min: 640 },
            height: { ideal: 1080, min: 480 },
          },
          audio: false,
        };

        const stream = await navigator.mediaDevices.getUserMedia(constraints);

        if (isCancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;

          const handleReady = () => {
            if (!isCancelled) {
              setIsStreaming(true);
              setIsConnecting(false);
            }
          };

          videoRef.current.onloadedmetadata = () => {
            videoRef.current
              ?.play()
              .then(handleReady)
              .catch((err) => {
                console.warn('Auto-play caught:', err);
                handleReady();
              });
          };

          videoRef.current.oncanplay = handleReady;

          if (videoRef.current.readyState >= 2) {
            handleReady();
          }
        }

        await checkVideoDevices();
      } catch (err) {
        console.error('Camera initialization error:', err);
        if (!isCancelled) {
          setIsConnecting(false);
          let message = 'Unable to access your device camera.';
          if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
            message = 'Camera permission was denied. Please allow camera permissions in your browser address bar and retry.';
          } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
            message = 'No camera or webcam was found on this device.';
          } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
            message = 'Camera is already in use by another app. Please close other camera applications.';
          }
          setCameraError(message);
        }
      }
    }

    initCamera();

    return () => {
      isCancelled = true;
      stopCameraStream();
    };
  }, [isCameraActive, facingMode, stopCameraStream, checkVideoDevices]);

  // Open live camera stream
  const handleStartCamera = () => {
    setCameraError(null);
    setIsCameraActive(true);
  };

  // Close live camera
  const handleStopCamera = () => {
    setIsCameraActive(false);
    setCameraError(null);
  };

  // Flip facing mode (Front vs Back camera)
  const handleToggleFacingMode = () => {
    setFacingMode((prev) => (prev === 'environment' ? 'user' : 'environment'));
  };

  // Capture snapshot from the live stream
  const handleCaptureSnapshot = () => {
    if (!videoRef.current || !isStreaming) return;

    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    const width = video.videoWidth || 1280;
    const height = video.videoHeight || 720;

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Visual shutter flash effect
    setIsCapturingFlash(true);

    // If front camera, optionally mirror the captured photo or draw standard
    ctx.drawImage(video, 0, 0, width, height);

    if (shutterTimerRef.current) {
      clearTimeout(shutterTimerRef.current);
    }
    shutterTimerRef.current = setTimeout(() => {
      shutterTimerRef.current = null;
      setIsCapturingFlash(false);
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            setCameraError('Could not capture photo from camera. Please try again.');
            return;
          }
          const timestamp = new Date();
          const fileName = `live_camera_${timestamp.toISOString().replace(/[:.]/g, '-')}.jpg`;
          const file = new File([blob], fileName, { type: 'image/jpeg' });

          setCaptureTime(
            timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
          );
          onPhotoCaptured(file);
          setIsCameraActive(false);
        },
        'image/jpeg',
        0.92
      );
    }, 120);
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Header */}
      {!hideHeader && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <label className="text-sm font-headline font-medium text-on-surface flex items-center gap-1">
            <span>Live camera evidence photo</span>
            <span className="text-error">*</span>
          </label>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-on-surface-variant bg-surface-container-low border border-on-background/10 px-2.5 py-1 rounded-md w-fit">
            <Video className="w-3.5 h-3.5 text-primary" strokeWidth={1.5} />
            <span>Camera capture only</span>
          </span>
        </div>
      )}

      {/* STATE 1: PHOTO CAPTURED PREVIEW */}
      {photoPreview && !isCameraActive && (
        <div className="relative rounded-xl border border-status-resolved/30 bg-surface-container-low p-4 sm:p-5 shadow-subtle">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="relative shrink-0">
              <img
                src={photoPreview}
                alt="Captured live fault evidence"
                className="w-28 h-28 sm:w-32 sm:h-32 object-cover rounded-lg border border-on-background/10"
              />
              <span className="absolute top-2 left-2 bg-status-resolved text-white text-[11px] font-mono font-medium px-2 py-0.5 rounded">
                Live
              </span>
            </div>

            <div className="flex-grow min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-medium bg-status-resolved/10 text-status-resolved border border-status-resolved/20">
                  <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                  Photo captured
                </span>
                {captureTime && (
                  <span className="text-xs font-mono tabular-nums text-outline">
                    {captureTime}
                  </span>
                )}
              </div>

              <h4 className="text-sm font-headline font-semibold text-on-surface truncate">
                {photoFile?.name || 'Live camera capture'}
              </h4>

              <span className="text-xs font-mono tabular-nums text-on-surface-variant block mt-0.5">
                {photoFile?.size ? `${(photoFile.size / (1024 * 1024)).toFixed(2)} MB` : 'JPEG image'}
              </span>

              <p className="text-xs text-on-surface-variant mt-2 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-status-resolved shrink-0" strokeWidth={1.5} />
                Captured directly from device camera
              </p>
            </div>

            <div className="flex sm:flex-col gap-2 w-full sm:w-auto shrink-0 mt-2 sm:mt-0">
              <button
                type="button"
                onClick={handleStartCamera}
                className="flex-1 sm:flex-none px-4 min-h-[40px] rounded-lg bg-primary text-on-primary hover:bg-primary-container text-xs font-headline font-medium transition-colors flex items-center justify-center gap-1.5 active:scale-[0.98]"
              >
                <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Retake</span>
              </button>

              <button
                type="button"
                onClick={onPhotoRemoved}
                className="px-3 min-h-[40px] rounded-lg border border-error/30 text-error hover:bg-error/5 text-xs font-headline font-medium transition-colors flex items-center justify-center gap-1.5 active:scale-[0.98]"
              >
                <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Remove</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STATE 2: CAMERA IS CURRENTLY LIVE (EMBEDDED VIEWFINDER) */}
      {isCameraActive && (
        <div className="relative w-full bg-neutral-950 rounded-xl overflow-hidden shadow-card border border-on-background/20 flex flex-col animate-fadeIn">
          {/* Viewfinder Top Bar */}
          <div className="px-4 py-3 bg-neutral-900 border-b border-white/10 flex items-center justify-between z-10">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isStreaming ? 'bg-red-500' : 'bg-neutral-500'}`} />
              <span className="text-white text-xs font-headline font-medium">
                {isStreaming ? 'Live camera' : 'Connecting camera'}
              </span>
              <span className="text-neutral-400 text-xs hidden sm:inline">
                ({facingMode === 'environment' ? 'Back camera' : 'Front camera'})
              </span>
            </div>

            <div className="flex items-center gap-2">
              {hasMultipleCameras && (
                <button
                  type="button"
                  onClick={handleToggleFacingMode}
                  className="px-2.5 min-h-[32px] rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors flex items-center gap-1.5"
                  title="Switch between front and back camera"
                >
                  <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Flip</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleStopCamera}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                aria-label="Close camera"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Viewfinder Video Frame */}
          <div className="relative w-full h-[280px] sm:h-[360px] bg-black flex items-center justify-center overflow-hidden">
            {cameraError ? (
              <div className="p-6 text-center max-w-md">
                <div className="w-11 h-11 rounded-lg bg-red-500/15 text-red-400 mx-auto flex items-center justify-center mb-3">
                  <AlertTriangle className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <h4 className="text-white font-headline font-semibold text-sm mb-2">Camera unavailable</h4>
                <p className="text-neutral-300 text-xs mb-4 leading-relaxed">{cameraError}</p>
                <button
                  type="button"
                  onClick={() => {
                    setCameraError(null);
                    setIsCameraActive(false);
                    setTimeout(() => setIsCameraActive(true), 50);
                  }}
                  className="px-4 min-h-[40px] rounded-lg bg-primary text-white text-xs font-medium hover:bg-primary-container transition-colors"
                >
                  Retry camera
                </button>
              </div>
            ) : (
              <>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  style={{ transform: facingMode === 'user' ? 'scaleX(-1)' : 'none' }}
                  className="w-full h-full object-cover bg-black"
                />

                {isConnecting && !isStreaming && (
                  <div className="absolute inset-0 bg-neutral-950/85 flex flex-col items-center justify-center p-6 text-center z-20">
                    <Loader2 className="w-7 h-7 text-primary-fixed animate-spin mb-3" strokeWidth={1.75} />
                    <span className="text-white text-xs font-headline font-medium">
                      Starting camera stream
                    </span>
                  </div>
                )}

                {isCapturingFlash && (
                  <div className="absolute inset-0 bg-white/90 z-30 pointer-events-none" />
                )}

                {isStreaming && (
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center p-6 sm:p-8">
                    <div className="w-full max-w-sm h-48 sm:h-56 border border-white/35 rounded-xl relative">
                      <span className="absolute -top-0.5 -left-0.5 w-5 h-5 border-t-2 border-l-2 border-primary-fixed rounded-tl-md" />
                      <span className="absolute -top-0.5 -right-0.5 w-5 h-5 border-t-2 border-r-2 border-primary-fixed rounded-tr-md" />
                      <span className="absolute -bottom-0.5 -left-0.5 w-5 h-5 border-b-2 border-l-2 border-primary-fixed rounded-bl-md" />
                      <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 border-b-2 border-r-2 border-primary-fixed rounded-br-md" />

                      <div className="absolute bottom-2.5 inset-x-0 text-center">
                        <span className="bg-black/75 text-white text-xs px-3 py-1 rounded-md">
                          Frame the fault or asset tag
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Viewfinder Bottom Capture Control Bar */}
          <div className="p-4 bg-neutral-900 border-t border-white/10 flex items-center justify-between">
            <button
              type="button"
              onClick={handleStopCamera}
              className="px-3.5 min-h-[36px] rounded-lg text-neutral-300 hover:text-white hover:bg-white/10 text-xs font-headline font-medium transition-colors"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={!isStreaming || cameraError}
              onClick={handleCaptureSnapshot}
              className={`w-14 h-14 rounded-full border-2 border-white flex items-center justify-center p-1 transition-[transform,opacity] duration-150 ${
                !isStreaming || cameraError
                  ? 'opacity-40 cursor-not-allowed'
                  : 'active:scale-95'
              }`}
              aria-label="Take photo"
            >
              <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-primary" />
              </div>
            </button>

            <span className="text-xs text-neutral-400 hidden sm:inline">
              Tap shutter
            </span>
          </div>
        </div>
      )}

      {/* STATE 3: IDLE / NO PHOTO YET */}
      {!photoPreview && !isCameraActive && (
        <div
          className={`w-full rounded-xl border border-dashed transition-colors p-6 sm:p-8 flex flex-col items-center justify-center text-center bg-surface-container-low/70 ${
            error
              ? 'border-error bg-error-container/30'
              : 'border-on-background/20 hover:border-primary/45'
          }`}
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
            <Camera className="w-6 h-6" strokeWidth={1.5} />
          </div>

          <h3 className="text-base font-headline font-semibold text-on-surface mb-1">
            Take a live photo of the fault
          </h3>
          <p className="text-xs font-sans text-on-surface-variant max-w-md mb-5 leading-relaxed">
            Use your device camera to capture the equipment condition on the spot. Gallery uploads are disabled to verify live equipment state.
          </p>

          <button
            type="button"
            onClick={handleStartCamera}
            className="px-5 min-h-[44px] rounded-lg bg-primary text-on-primary hover:bg-primary-container font-headline font-medium text-sm shadow-subtle transition-colors flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            <Camera className="w-4 h-4" strokeWidth={1.75} />
            <span>Start live camera</span>
          </button>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <span className="text-xs text-error font-medium flex items-center gap-1.5 mt-0.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
          {error}
        </span>
      )}
    </div>
  );
}
