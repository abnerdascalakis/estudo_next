'use client'

import { motion } from "framer-motion";

export default function dashboard() {
  return (
   <section className="flex hscreen items-ceneter justify-center bg-zinc-950">
    <motion.div 
     className="w-44 h-44 bg-blue-600"
     animate={{ rotate: 360 }}
     transition={{ duration: 3}}
     ></motion.div>

    </section>

  );
}