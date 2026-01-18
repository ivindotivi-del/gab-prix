
import React, { useState, useEffect } from 'react';
import { Product, PriceAlert } from '../types';
import { Icons } from '../constants';
import { analyzePriceTag } from '../services/geminiService';

interface ReportModalProps {
  product: Product;
  onClose: () => void;
  onSubmit: (alert: Omit<PriceAlert, 'id' | 'timestamp' | 'status'>) => void;
}

const ReportModal: React.FC<ReportModalProps> = ({ product, onClose, onSubmit }) => {
  const [storeName, setStoreName] = useState('');
  const [reportedPrice, setReportedPrice] = useState<string>('');
  const [location, setLocation] = useState<{ latitude: number, longitude: number } | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isLocating, setIsLocating] = useState(false);

  useEffect(() => {
    // Attempt to get location automatically
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
        setIsLocating(false);
      },
      () => setIsLocating(false)
    );
  }, []);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result as string;
        setPhoto(base64);
        
        // Auto-analyze with Gemini
        setIsAnalyzing(true);
        const data = await analyzePriceTag(base64);
        if (data && data.price) {
          setReportedPrice(data.price.toString());
        }
        setIsAnalyzing(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storeName || !reportedPrice) return;
    
    onSubmit({
      productId: product.id,
      productName: product.name,
      storeName,
      reportedPrice: parseFloat(reportedPrice),
      location,
      photoUrl: photo,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <h2 className="text-xl font-bold text-slate-800">Signaler une anomalie</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6">
          <div className="flex items-center gap-4 bg-blue-50 p-4 rounded-xl border border-blue-100">
            <img src={product.image} alt={product.name} className="w-16 h-16 rounded-lg object-cover shadow-sm" />
            <div>
              <p className="font-semibold text-blue-900">{product.name}</p>
              <p className="text-sm text-blue-700">Prix officiel : {product.officialPrice.toFixed(2)}€ / {product.unit}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nom de la boutique</label>
              <input
                required
                type="text"
                placeholder="Ex: Super U, Marché Central..."
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Prix constaté (€)</label>
              <div className="relative">
                <input
                  required
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={reportedPrice}
                  onChange={(e) => setReportedPrice(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
                {isAnalyzing && (
                  <div className="absolute right-3 top-2 flex items-center gap-2 text-xs text-blue-600 animate-pulse">
                    <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    Analyse Gemini...
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-slate-700 mb-1">Position GPS</label>
                <div className={`flex items-center gap-2 p-2 border border-slate-200 rounded-lg bg-slate-50 ${isLocating ? 'animate-pulse' : ''}`}>
                  <Icons.Map />
                  <span className="text-xs text-slate-600 overflow-hidden text-ellipsis whitespace-nowrap">
                    {location ? `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}` : (isLocating ? 'Recherche...' : 'Position non détectée')}
                  </span>
                </div>
              </div>
              
              <div className="flex-none">
                <label className="block text-sm font-medium text-slate-700 mb-1">Preuve photo</label>
                <label className="cursor-pointer flex items-center justify-center w-12 h-10 border border-slate-200 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
                  <Icons.Camera />
                  <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handlePhotoChange} />
                </label>
              </div>
            </div>

            {photo && (
              <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-inner bg-slate-200">
                <img src={photo} alt="Preuve" className="w-full h-full object-contain" />
                <button 
                  type="button"
                  onClick={() => setPhoto(null)}
                  className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full shadow-md hover:bg-red-600"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-slate-600 font-medium bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex-[2] px-4 py-2 text-white font-bold bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
            >
              Envoyer à la DGCCRF
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportModal;
