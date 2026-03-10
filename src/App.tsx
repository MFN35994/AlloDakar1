import { Locate, LogOut } from 'lucide-react'
import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { collection, addDoc, onSnapshot, query, where, doc, updateDoc } from 'firebase/firestore'
import { db } from './lib/firebase'
import MapComponent from './components/MapComponent'
import ClientInterface from './components/ClientInterface'
import DriverInterface from './components/DriverInterface'
import Login from './components/Login'

export default function App() {
  const [driverLocation, setDriverLocation] = useState<[number, number]>([14.7167, -17.4677])
  const [userRole, setUserRole] = useState<'client' | 'driver' | null>(null)
  const [rideRequest, setRideRequest] = useState<{ id: string; from: string; to: string; price: number; status: string } | null>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setDriverLocation(prev => [prev[0] + (Math.random() - 0.5) * 0.001, prev[1] + (Math.random() - 0.5) * 0.001])
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (userRole === 'driver') {
      const q = query(collection(db, 'rides'), where('status', '==', 'pending'))
      const unsubscribe = onSnapshot(q, (snapshot) => {
        if (!snapshot.empty) {
          const doc = snapshot.docs[0]
          setRideRequest({ id: doc.id, ...doc.data() } as any)
        } else {
          setRideRequest(null)
        }
      })
      return () => unsubscribe()
    }
  }, [userRole])

  const handleRequestRide = async (ride: { from: string; to: string; price: number }) => {
    await addDoc(collection(db, 'rides'), { ...ride, status: 'pending' })
    alert('Demande envoyée !')
  }

  const handleAcceptRide = async () => {
    if (rideRequest) {
      await updateDoc(doc(db, 'rides', rideRequest.id), { status: 'accepted' })
      alert('Trajet accepté !')
    }
  }

  if (!userRole) {
    return <Login onLogin={setUserRole} />
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-zinc-100">
      {/* Map Background */}
      <div className="absolute inset-0 z-0">
        <MapComponent driverLocation={driverLocation} />
      </div>

      {/* Header */}
      <header className="absolute top-6 left-6 right-6 z-10 flex justify-between items-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold tracking-tighter text-black bg-yellow-400 px-6 py-3 rounded-2xl shadow-lg border-4 border-black"
        >
          Allo Dakar ({userRole === 'client' ? 'Client' : 'Chauffeur'})
        </motion.h1>
        <div className="flex gap-2">
          <button 
            onClick={() => setUserRole(null)}
            className="p-4 rounded-2xl bg-white shadow-lg text-black hover:bg-zinc-100 transition border-4 border-black flex items-center gap-2"
          >
            <LogOut size={24} />
            <span className="font-bold">Déconnexion</span>
          </button>
        </div>
      </header>

      {/* Interface */}
      {userRole === 'client' ? (
        <ClientInterface onRequestRide={handleRequestRide} />
      ) : (
        <DriverInterface 
          rideRequest={rideRequest} 
          onAccept={handleAcceptRide} 
          onRefuse={() => setRideRequest(null)} 
        />
      )}

      {/* Map Controls */}
      <motion.button 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-8 right-6 z-10 p-4 rounded-2xl bg-white shadow-lg text-black hover:bg-zinc-100 transition border-4 border-black"
      >
        <Locate size={24} />
      </motion.button>
    </div>
  )
}
