import React, { useState, useRef, useEffect, useCallback } from 'react';
import { X, Check, ZoomIn, ZoomOut, RotateCw, RotateCcw, Crop, Move } from 'lucide-react';

interface ImageCropperModalProps {
  isOpen: boolean;
  imageUrl: string | null;
  imageTitle?: string;
  onClose: () => void;
  onApplyCrop: (croppedDataUrl: string) => void;
}

type AspectRatioType = '16:9' | '4:3' | '1:1' | 'free';

export const ImageCropperModal: React.FC<ImageCropperModalProps> = ({
  isOpen,
  imageUrl,
  imageTitle = 'Project Screenshot',
  onClose,
  onApplyCrop,
}) => {
  const [aspectRatio, setAspectRatio] = useState<AspectRatioType>('16:9');
  const [zoom, setZoom] = useState<number>(1);
  const [rotation, setRotation] = useState<number>(0);
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setZoom(1);
      setRotation(0);
      setPosition({ x: 0, y: 0 });
    }
  }, [isOpen, imageUrl]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setDragStart({
        x: e.touches[0].clientX - position.x,
        y: e.touches[0].clientY - position.y,
      });
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || e.touches.length !== 1) return;
    setPosition({
      x: e.touches[0].clientX - dragStart.x,
      y: e.touches[0].clientY - dragStart.y,
    });
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.15, 3));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.15, 0.5));
  const handleRotate = () => setRotation((prev) => (prev + 90) % 360);
  const handleReset = () => {
    setZoom(1);
    setRotation(0);
    setPosition({ x: 0, y: 0 });
  };

  const getAspectDimensions = () => {
    switch (aspectRatio) {
      case '16:9':
        return 'aspect-video';
      case '4:3':
        return 'aspect-[4/3]';
      case '1:1':
        return 'aspect-square';
      case 'free':
      default:
        return 'aspect-video';
    }
  };

  const generateCroppedImage = useCallback(() => {
    if (!imageUrl) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageUrl;

    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let targetWidth = 1280;
      let targetHeight = 720;

      if (aspectRatio === '4:3') {
        targetWidth = 1200;
        targetHeight = 900;
      } else if (aspectRatio === '1:1') {
        targetWidth = 1000;
        targetHeight = 1000;
      }

      canvas.width = targetWidth;
      canvas.height = targetHeight;

      ctx.fillStyle = '#050B0D';
      ctx.fillRect(0, 0, targetWidth, targetHeight);

      ctx.save();
      ctx.translate(targetWidth / 2, targetHeight / 2);

      const container = containerRef.current;
      const scaleFactor = container ? targetWidth / container.clientWidth : 1;

      ctx.translate(position.x * scaleFactor, position.y * scaleFactor);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.scale(zoom, zoom);

      const imgAspect = img.naturalWidth / img.naturalHeight;
      const targetAspect = targetWidth / targetHeight;

      let drawWidth = targetWidth;
      let drawHeight = targetHeight;

      if (imgAspect > targetAspect) {
        drawHeight = targetHeight;
        drawWidth = drawHeight * imgAspect;
      } else {
        drawWidth = targetWidth;
        drawHeight = drawWidth / imgAspect;
      }

      ctx.drawImage(
        img,
        -drawWidth / 2,
        -drawHeight / 2,
        drawWidth,
        drawHeight
      );

      ctx.restore();

      const croppedResult = canvas.toDataURL('image/jpeg', 0.94);
      onApplyCrop(croppedResult);
      onClose();
    };
  }, [imageUrl, aspectRatio, position, rotation, zoom, onApplyCrop, onClose]);

  if (!isOpen || !imageUrl) return null;

  return (
    <div
      id="image-cropper-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#050B0D]/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="image-cropper-modal-container"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-[#092B2B] border border-[#063C38] rounded-2xl p-4 sm:p-6 shadow-2xl shadow-black/80 max-h-[95vh] flex flex-col"
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#063C38] shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#063C38] border border-[#D7FF4F]/30 flex items-center justify-center text-[#D7FF4F]">
              <Crop className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
                Crop &amp; Position Image
              </h3>
              <p className="text-xs text-[#A6ADAD] truncate max-w-[280px] sm:max-w-md">
                {imageTitle}
              </p>
            </div>
          </div>
          <button
            id="close-cropper-modal-btn"
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-[#050B0D] hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] border border-white/25 hover:border-[#D7FF4F] shadow-xl transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer group"
            aria-label="Close cropper screen"
            title="Close (Esc)"
          >
            <X className="w-5 h-5 transition-colors" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 py-3 shrink-0">
          <div className="flex items-center gap-1.5 bg-[#050B0D] p-1 rounded-xl border border-[#063C38]">
            <span className="text-[11px] font-semibold text-[#A6ADAD] px-2 uppercase tracking-wider">
              Ratio:
            </span>
            {(['16:9', '4:3', '1:1', 'free'] as AspectRatioType[]).map((ratio) => (
              <button
                key={ratio}
                id={`cropper-ratio-btn-${ratio.replace(':', '-')}`}
                onClick={() => setAspectRatio(ratio)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  aspectRatio === ratio
                    ? 'bg-[#D7FF4F] text-[#050B0D] shadow-md'
                    : 'text-[#A6ADAD] hover:text-white hover:bg-[#063C38]'
                }`}
              >
                {ratio === '16:9' ? '16:9 (Card)' : ratio}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 text-xs text-[#A6ADAD]">
            <Move className="w-3.5 h-3.5 text-[#D7FF4F]" />
            <span>Click &amp; drag to reposition</span>
          </div>
        </div>

        <div className="relative w-full flex-grow flex items-center justify-center bg-[#050B0D] rounded-xl overflow-hidden border border-[#063C38] p-2 sm:p-4 my-1 select-none">
          <div
            ref={containerRef}
            id="cropper-viewport-frame"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className={`relative w-full max-w-xl ${getAspectDimensions()} mx-auto rounded-lg overflow-hidden cursor-grab active:cursor-grabbing border-2 border-dashed border-[#D7FF4F]/75 bg-[#050B0D] shadow-inner`}
          >
            <div className="absolute inset-0 pointer-events-none grid grid-cols-3 grid-rows-3 z-20 border border-white/20">
              <div className="border-r border-b border-white/15" />
              <div className="border-r border-b border-white/15" />
              <div className="border-b border-white/15" />
              <div className="border-r border-b border-white/15" />
              <div className="border-r border-b border-white/15" />
              <div className="border-b border-white/15" />
              <div className="border-r border-white/15" />
              <div className="border-r border-white/15" />
              <div />
            </div>

            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none transition-transform duration-75"
              style={{
                transform: `translate(${position.x}px, ${position.y}px) rotate(${rotation}deg) scale(${zoom})`,
              }}
            >
              <img
                ref={imageRef}
                src={imageUrl}
                alt="Crop preview"
                referrerPolicy="no-referrer"
                className="max-w-none w-full h-full object-cover select-none pointer-events-none"
                draggable={false}
              />
            </div>
          </div>
        </div>

        <div className="pt-3 pb-1 border-t border-[#063C38] shrink-0 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 flex-grow max-w-xs">
              <button
                type="button"
                id="cropper-zoom-out-btn"
                onClick={handleZoomOut}
                className="p-1.5 rounded-lg bg-[#050B0D] hover:bg-[#063C38] text-white border border-[#063C38] transition-colors cursor-pointer"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <input
                type="range"
                id="cropper-zoom-range"
                min="0.5"
                max="3"
                step="0.05"
                value={zoom}
                onChange={(e) => setZoom(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-[#050B0D] rounded-lg appearance-none cursor-pointer accent-[#D7FF4F]"
              />
              <button
                type="button"
                id="cropper-zoom-in-btn"
                onClick={handleZoomIn}
                className="p-1.5 rounded-lg bg-[#050B0D] hover:bg-[#063C38] text-white border border-[#063C38] transition-colors cursor-pointer"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <span className="text-[11px] font-mono font-semibold text-[#D7FF4F] w-10 text-right tabular-nums">
                {Math.round(zoom * 100)}%
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                id="cropper-rotate-btn"
                onClick={handleRotate}
                className="px-3 py-1.5 rounded-xl bg-[#050B0D] hover:bg-[#063C38] text-white border border-[#063C38] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Rotate 90 degrees"
              >
                <RotateCw className="w-3.5 h-3.5 text-[#D7FF4F]" />
                <span>Rotate</span>
              </button>

              <button
                type="button"
                id="cropper-reset-btn"
                onClick={handleReset}
                className="px-3 py-1.5 rounded-xl bg-[#050B0D] hover:bg-[#063C38] text-[#A6ADAD] hover:text-white border border-[#063C38] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Reset position & zoom"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-3 border-t border-[#063C38]">
            <button
              type="button"
              id="cropper-cancel-btn"
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#050B0D] hover:bg-[#063C38] border border-white/25 hover:border-[#D7FF4F] transition-colors cursor-pointer flex items-center justify-center gap-1.5 active:scale-95"
            >
              <X className="w-4 h-4 text-[#D7FF4F]" />
              <span>Close Screen</span>
            </button>
            <button
              type="button"
              id="cropper-apply-btn"
              onClick={generateCroppedImage}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#050B0D] bg-[#D7FF4F] hover:bg-[#c5f035] shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-105 active:scale-95"
            >
              <Check className="w-4 h-4" />
              <span>Apply Crop</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
