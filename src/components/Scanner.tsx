import { useRef } from 'react';
import { Button } from './ui/button';

interface ScannerProps {
  onClose: () => void;
  onSimulateScan: () => void;
}

const Scanner = ({ onClose, onSimulateScan }: ScannerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-2xl p-6 max-w-lg w-full border border-border">
        <h3 className="text-2xl font-bold text-primary mb-4 text-center">
          Scan QR Code
        </h3>
        
        <div className="bg-black rounded-lg overflow-hidden mb-4 aspect-square">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            playsInline
          />
          <canvas ref={canvasRef} className="hidden" />
        </div>

        <p className="text-foreground text-center mb-4">
          Point your camera at the QR code
        </p>

        <div className="flex gap-3">
          <Button
            onClick={onClose}
            variant="secondary"
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            onClick={onSimulateScan}
            className="flex-1"
          >
            [Demo: Simulate Scan]
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Scanner;
