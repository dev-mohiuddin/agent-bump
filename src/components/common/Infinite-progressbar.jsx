
import { motion } from "framer-motion"

export default function ProgressStripe() {
  return (
    <div className="relative w-full h-2 overflow-hidden rounded-full">
      <motion.div
        className="absolute top-0 left-0 h-full w-[200%] bg-[repeating-linear-gradient(45deg,#8EEA60_0_5px,transparent_5px,transparent_9px)]"
        animate={{ x: ["-50%", "0%"] }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
      />
    </div>
  )
}