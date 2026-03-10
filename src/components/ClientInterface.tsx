import { MapPin, Search, Navigation, Clock } from 'lucide-react'
import { motion } from 'motion/react'

interface ClientInterfaceProps {
  onRequestRide: (ride: { from: string; to: string; price: number }) => void
}

export default function ClientInterface({ onRequestRide }: ClientInterfaceProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
      className="absolute bottom-6 left-4 right-4 z-10 md:left-6 md:w-full md:max-w-sm"
    >
      <div className="bg-white p-5 md:p-7 rounded-3xl shadow-2xl border-4 border-black">
        <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-black">Où allons-nous ?</h2>
        
        <div className="space-y-3 md:space-y-4">
          <div className="flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-2xl bg-yellow-100 border-2 border-black">
            <MapPin className="text-black" size={20} />
            <input type="text" placeholder="Départ" className="bg-transparent w-full outline-none text-base md:text-lg placeholder:text-zinc-500" />
          </div>
          <div className="flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-2xl bg-yellow-100 border-2 border-black">
            <Navigation className="text-black" size={20} />
            <input type="text" placeholder="Destination" className="bg-transparent w-full outline-none text-base md:text-lg placeholder:text-zinc-500" />
          </div>
          
          <button 
            onClick={() => onRequestRide({ from: 'Plateau', to: 'Almadies', price: 2500 })}
            className="w-full py-3 md:py-4 rounded-2xl bg-black text-white text-base md:text-lg font-semibold hover:bg-zinc-800 transition shadow-lg flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            <Search size={18} />
            Rechercher
          </button>
        </div>

        <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t-2 border-black flex justify-between items-center text-black">
          <div className="flex items-center gap-2 bg-yellow-400 px-3 py-1.5 rounded-full text-xs md:text-sm font-bold">
            <Clock size={14} />
            <span>Maintenant</span>
          </div>
          <span className="font-bold text-lg md:text-xl">2500 FCFA</span>
        </div>
      </div>
    </motion.div>
  )
}
