
import React, { useState, useEffect } from 'react';
import { AppRoute, Product, PriceAlert } from './types';
import { Icons } from './constants';
import ProductList from './components/ProductList';
import ReportModal from './components/ReportModal';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.HOME);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [alerts, setAlerts] = useState<PriceAlert[]>([]);
  const [showNotification, setShowNotification] = useState<string | null>(null);

  const handleReportSubmit = (data: Omit<PriceAlert, 'id' | 'timestamp' | 'status'>) => {
    const newAlert: PriceAlert = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      status: 'pending'
    };
    
    setAlerts(prev => [newAlert, ...prev]);
    setSelectedProduct(null);
    setShowNotification("Signalement envoyé avec succès à la DGCCRF !");
    setTimeout(() => setShowNotification(null), 5000);
  };

  const getChartData = () => {
    const recentAlerts = alerts.slice(0, 5);
    return recentAlerts.map(a => ({
      name: a.productName.split(' ')[0],
      price: a.reportedPrice,
      official: 1.5, // Generic official price for mock chart
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentRoute(AppRoute.HOME)}>
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-200">
              G
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 leading-none">Gab Prix Contrôl</h1>
              <p className="text-[10px] text-blue-600 font-bold tracking-widest uppercase">Vigilance Consommateur</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => setCurrentRoute(AppRoute.HOME)} className={`font-semibold transition-colors ${currentRoute === AppRoute.HOME ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'}`}>Tableau de Bord</button>
            <button onClick={() => setCurrentRoute(AppRoute.SEARCH)} className={`font-semibold transition-colors ${currentRoute === AppRoute.SEARCH ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'}`}>Vérifier un Prix</button>
            <button onClick={() => setCurrentRoute(AppRoute.REPORTS)} className={`font-semibold transition-colors ${currentRoute === AppRoute.REPORTS ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'}`}>Mes Signalements</button>
          </nav>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center px-3 py-1 bg-red-50 text-red-600 text-xs font-bold rounded-full border border-red-100">
              Direct DGCCRF
            </span>
          </div>
        </div>
      </header>

      {/* Notification */}
      {showNotification && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 animate-bounce">
          <div className="bg-green-600 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            <span className="font-bold">{showNotification}</span>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
        {currentRoute === AppRoute.HOME && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-600 rounded-3xl p-8 text-white shadow-xl shadow-blue-100 flex flex-col justify-between">
                <div>
                  <h2 className="text-4xl font-black mb-2">{alerts.length}</h2>
                  <p className="text-blue-100 font-medium">Anomalies signalées</p>
                </div>
                <button 
                  onClick={() => setCurrentRoute(AppRoute.SEARCH)}
                  className="mt-8 bg-white text-blue-600 font-bold py-3 px-6 rounded-xl hover:bg-blue-50 transition-colors text-center"
                >
                  Nouveau Signalement
                </button>
              </div>

              <div className="md:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                  Dernières Flambées de Prix constatées
                </h3>
                <div className="h-48 w-full">
                  {alerts.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={getChartData()}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                        <YAxis hide />
                        <Tooltip 
                          cursor={{fill: '#f8fafc'}}
                          contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                        />
                        <Bar dataKey="price" radius={[6, 6, 0, 0]}>
                          {getChartData().map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#2563eb' : '#3b82f6'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex items-center justify-center text-slate-400 font-medium text-sm">
                      Aucune donnée à afficher pour le moment.
                    </div>
                  )}
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800">Produits Sous Surveillance</h2>
                <button onClick={() => setCurrentRoute(AppRoute.SEARCH)} className="text-blue-600 font-bold text-sm hover:underline">Voir tout</button>
              </div>
              <ProductList onSelectProduct={setSelectedProduct} />
            </section>
          </div>
        )}

        {currentRoute === AppRoute.SEARCH && (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
             <div className="bg-blue-600 rounded-3xl p-8 text-white mb-8">
               <h2 className="text-3xl font-black mb-2">Vérification de Prix</h2>
               <p className="text-blue-100 opacity-90 max-w-xl">Recherchez un produit pour comparer son prix actuel avec les tarifs officiels bloqués par le gouvernement.</p>
             </div>
             <ProductList onSelectProduct={setSelectedProduct} />
          </div>
        )}

        {currentRoute === AppRoute.REPORTS && (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-black text-slate-900 mb-8">Mes Signalements</h2>
            {alerts.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icons.Alert />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Aucun signalement</h3>
                <p className="text-slate-500 mt-2">Vous n'avez pas encore envoyé de signalement d'anomalie.</p>
                <button onClick={() => setCurrentRoute(AppRoute.SEARCH)} className="mt-6 bg-blue-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-blue-100">Commencer</button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {alerts.map(alert => (
                  <div key={alert.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-bold text-slate-900">{alert.productName}</h4>
                        <p className="text-sm text-slate-500">{alert.storeName}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        alert.status === 'pending' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                      }`}>
                        {alert.status === 'pending' ? 'En attente' : 'Vérifié'}
                      </span>
                    </div>
                    <div className="flex items-end justify-between">
                      <span className="text-2xl font-black text-red-500">{alert.reportedPrice.toFixed(2)}€</span>
                      <span className="text-xs text-slate-400">{new Date(alert.timestamp).toLocaleDateString('fr-FR')}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer / Mobile Nav */}
      <footer className="md:hidden sticky bottom-0 bg-white border-t border-slate-200 px-6 py-4 flex justify-between items-center z-40">
        <button onClick={() => setCurrentRoute(AppRoute.HOME)} className={`flex flex-col items-center gap-1 ${currentRoute === AppRoute.HOME ? 'text-blue-600' : 'text-slate-400'}`}>
           <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
           <span className="text-[10px] font-bold">Accueil</span>
        </button>
        <button onClick={() => setCurrentRoute(AppRoute.SEARCH)} className={`flex flex-col items-center gap-1 ${currentRoute === AppRoute.SEARCH ? 'text-blue-600' : 'text-slate-400'}`}>
           <Icons.Search />
           <span className="text-[10px] font-bold">Vérifier</span>
        </button>
        <button onClick={() => setCurrentRoute(AppRoute.REPORTS)} className={`flex flex-col items-center gap-1 ${currentRoute === AppRoute.REPORTS ? 'text-blue-600' : 'text-slate-400'}`}>
           <Icons.Alert />
           <span className="text-[10px] font-bold">Mes Alertes</span>
        </button>
      </footer>

      {/* Modals */}
      {selectedProduct && (
        <ReportModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
          onSubmit={handleReportSubmit}
        />
      )}
    </div>
  );
};

export default App;
