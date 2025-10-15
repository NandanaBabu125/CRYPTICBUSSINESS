import { QRCodeSVG } from 'qrcode.react';
import { Download, Printer } from 'lucide-react';

const QRCodes = () => {
  const handlePrint = () => {
    window.print();
  };

  const levels = [
    { level: 1, code: 'CRYPTIC_LEVEL_1', title: 'Entry QR Code - Start Level 1' },
    ...Array.from({ length: 9 }, (_, i) => ({
      level: i + 2,
      code: `CRYPTIC_LEVEL_${i + 2}`,
      title: `Level ${i + 1} → Level ${i + 2}`
    }))
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-950 via-orange-900 to-yellow-950 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 print:mb-4">
          <h1 className="text-5xl font-bold text-amber-300 mb-4">🗺️ Cryptic Hunt QR Codes</h1>
          <p className="text-amber-200 text-lg mb-6">Print or save these QR codes to set up your treasure hunt</p>
          
          <div className="flex gap-4 justify-center print:hidden">
            <button
              onClick={handlePrint}
              className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-lg font-semibold flex items-center gap-2 transition-all shadow-lg"
            >
              <Printer size={20} />
              Print All Codes
            </button>
            <a
              href="/"
              className="px-6 py-3 bg-orange-700 hover:bg-orange-600 text-white rounded-lg font-semibold flex items-center gap-2 transition-all shadow-lg"
            >
              🏠 Back to Game
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 print:grid-cols-2">
          {levels.map(({ level, code, title }) => (
            <div
              key={level}
              className="bg-white rounded-xl p-6 shadow-2xl print:break-inside-avoid print:shadow-none print:border print:border-gray-300"
            >
              <div className="text-center mb-4">
                <h2 className="text-2xl font-bold text-amber-900 mb-1">
                  {level === 1 ? '🚪 ENTRY CODE' : `🔑 LEVEL ${level} QR CODE`}
                </h2>
                <p className="text-sm text-orange-700 font-semibold">{title}</p>
              </div>

              <div className="flex justify-center bg-white p-4 rounded-lg">
                <QRCodeSVG
                  value={code}
                  size={200}
                  level="H"
                  includeMargin={true}
                />
              </div>

              <div className="mt-4 text-center">
                <p className="text-xs text-gray-600 font-mono break-all">
                  {code}
                </p>
              </div>

              {level === 1 && (
                <div className="mt-3 bg-yellow-50 border border-yellow-300 rounded p-2">
                  <p className="text-xs text-yellow-800 text-center font-semibold">
                    Place this at the starting location
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 bg-amber-900 bg-opacity-60 backdrop-blur-sm rounded-xl p-6 text-amber-100 print:hidden border-2 border-amber-700">
          <h3 className="text-xl font-bold text-amber-300 mb-3">🎯 Setup Instructions:</h3>
          <ol className="list-decimal list-inside space-y-2">
            <li>Print all QR codes or save them as images (right-click to save individual codes)</li>
            <li>Place the <strong>ENTRY CODE</strong> at your starting location</li>
            <li>Hide <strong>Level 2-10 codes</strong> at locations corresponding to your clues</li>
            <li>Make sure each QR code is accessible but challenging to find</li>
            <li>Players scan each code to unlock the next level</li>
          </ol>
          <div className="mt-4 pt-4 border-t border-amber-700">
            <p className="text-sm text-amber-200">
              💡 <strong>Tip:</strong> You can screenshot individual QR codes or use the Print button to print all codes at once.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          body {
            background: white;
          }
          .print\\:hidden {
            display: none !important;
          }
          .print\\:break-inside-avoid {
            break-inside: avoid;
          }
        }
      `}</style>
    </div>
  );
};

export default QRCodes;
