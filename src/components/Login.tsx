import { motion } from 'motion/react'
import { Car, User } from 'lucide-react'

interface LoginProps {
  onLogin: (role: 'client' | 'driver') => void
}

export default function Login({ onLogin }: LoginProps) {
  return (
    <div className="h-screen w-full flex items-center justify-center bg-yellow-400 p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md border-4 border-black"
      >
        <h1 className="text-3xl font-bold text-center mb-8 text-black">Allo Dakar</h1>
        
        <div className="space-y-4">
          <button 
            onClick={() => onLogin('client')}
            className="w-full py-4 rounded-2xl bg-black text-white font-semibold hover:bg-zinc-800 transition flex items-center justify-center gap-3"
          >
            <User size={24} />
            Client
          </button>
          
          <button 
            onClick={() => onLogin('driver')}
            className="w-full py-4 rounded-2xl bg-yellow-400 text-black font-semibold border-2 border-black hover:bg-yellow-500 transition flex items-center justify-center gap-3"
          >
            <Car size={24} />
            Chauffeur
          </button>
        </div>
      </motion.div>
    </div>
  )
}
