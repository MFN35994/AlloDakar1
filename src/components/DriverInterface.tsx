import { motion } from 'motion/react'
import { Check, X } from 'lucide-react'

interface DriverInterfaceProps {
  rideRequest: { from: string; to: string; price: number } | null
  onAccept: () => void
  onRefuse: () => void
}

export default function DriverInterface({ rideRequest, onAccept, onRefuse }: DriverInterfaceProps) {
  if (!rideRequest) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute bottom-6 left-4 right-4 z-10 md:left-6 md:w-full md:max-w-sm"
      >
        <div className="bg-white p-5 rounded-3xl shadow-2xl border-4 border-black text-center">
          <p className="font-bold text-lg">En attente de demandes...</p>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
      className="absolute bottom-6 left-4 right-4 z-10 md:left-6 md:w-full md:max-w-sm"
    >
      <div className="bg-white p-5 md:p-7 rounded-3xl shadow-2xl border-4 border-black">
        <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-black">Nouvelle demande</h2>
        
        <div className="bg-yellow-100 p-4 rounded-2xl mb-6 border-2 border-black">
          <p className="text-sm font-bold text-black">De: {rideRequest.from}</p>
          <p className="text-sm font-bold text-black">À: {rideRequest.to}</p>
          <p className="text-2xl font-bold mt-2 text-black">{rideRequest.price} FCFA</p>
        </div>
        
        <div className="flex gap-4">
          <button 
            onClick={onRefuse}
            className="flex-1 py-3 md:py-4 rounded-2xl bg-white text-black font-bold border-2 border-black hover:bg-zinc-100 transition flex items-center justify-center gap-2"
          >
            <X size={20} />
            Refuser
          </button>
          <button 
            onClick={onAccept}
            className="flex-1 py-3 md:py-4 rounded-2xl bg-black text-white font-bold hover:bg-zinc-800 transition flex items-center justify-center gap-2"
          >
            <Check size={20} />
            Accepter
          </button>
        </div>
      </div>
    </motion.div>
  )
}
