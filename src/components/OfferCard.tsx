import React from 'react';
import { CheckCircle } from 'lucide-react';
import guiaOffer from '../assets/guia-materno-offer.jpg';

const OfferCard: React.FC = () => {
  const handleCTAClick = () => {
    window.open('https://pay.hotmart.com/U104594080S?off=bknumap3', '_blank');
  };

  return (
    <section className="py-12 px-4 bg-white">
      <div className="container mx-auto max-w-4xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          {/* Columna Izquierda - Imagen */}
          <div className="flex justify-center lg:justify-end">
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200 max-w-sm">
              <img
                src={guiaOffer}
                alt="Guía Materna"
                className="w-full h-auto rounded-lg shadow-md"
                loading="lazy"
              />
              <div className="text-center mt-4">
                <h4 className="text-lg font-bold text-gray-800">GUÍA MATERNA</h4>
                <p className="text-sm text-gray-600">La Guía Completa para Madres</p>
              </div>
            </div>
          </div>

          {/* Columna Derecha - Oferta */}
          <div className="space-y-6">

            {/* Badge de Descuento Rojo */}
            <div className="flex justify-center">
              <div className="bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-4 rounded-full shadow-lg">
                <span className="text-lg md:text-xl font-bold uppercase tracking-wide">
                  DESCUENTO EXCLUSIVO DEL 50%
                </span>
              </div>
            </div>

            {/* Precio Original Tachado */}
            <div className="text-center">
              <span className="text-2xl text-gray-400 line-through font-medium">
                De $9.90
              </span>
            </div>

            {/* Oferta Exclusiva Label */}
            <div className="text-center">
              <span className="text-xl md:text-2xl font-bold text-green-600 uppercase">
                ¡OFERTA EXCLUSIVA:
              </span>
            </div>

            {/* Precio Grande */}
            <style>
              {`
                #big-price {
                  font-size: 7.5vw !important;
                  line-height: 1 !important;
                  color: #16a34a !important; /* green-600 */
                  font-weight: 900 !important;
                  letter-spacing: -2px !important;
                  display: block !important;
                  width: 100% !important;
                  margin: 10px 0 !important;
                }
                @media (min-width: 768px) {
                  #big-price {
                    font-size: 80px !important;
                  }
                }
              `}
            </style>
            <div className="text-center">
              <div id="big-price">
                $4.95
              </div>
            </div>

            {/* Texto de Urgencia */}
            <div className="text-center">
              <p className="text-lg md:text-xl text-gray-700 font-medium">
                ¡Oferta increíble por tiempo limitado!
              </p>
            </div>

            {/* Botón Principal Verde */}
            <button
              onClick={handleCTAClick}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold text-xl md:text-2xl py-6 px-8 rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-300 w-full max-w-2xl mx-auto uppercase"
            >
              QUIERO MI E-BOOK
            </button>

            {/* Íconos de Confianza */}
            <div className="flex items-center justify-center space-x-8 text-sm pt-4">
              <div className="flex items-center text-green-600">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span className="font-medium">Compra 100% Segura</span>
              </div>
              <div className="flex items-center text-blue-600">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span className="font-medium">Acceso Inmediato y Vitalicio</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bloque de Valor Amarillo */}
        <div className="bg-yellow-50 border-2 border-yellow-200 p-6 rounded-2xl">
          <p className="text-base md:text-lg text-gray-800 font-medium text-center leading-relaxed">
            🎁 Recibirás el paquete completo: La Guía Materna Completa + Consejos de Cuidado + Lista de Ajuar + Rutina del Bebé + 4 Bonos Exclusivos + Acceso Vitalicio
          </p>
        </div>
      </div>
    </section>
  );
};

export default OfferCard;