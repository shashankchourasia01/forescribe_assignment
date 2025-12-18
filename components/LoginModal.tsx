"use client";
import { motion } from "framer-motion";
import ProviderButton from "./ProviderButoon";

export default function LoginModal() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="relative z-10 w-full max-w-md rounded-2xl bg-black/70 backdrop-blur-xl p-8 text-white shadow-xl"
    >
    <div className="relative z-10 w-full max-w-md rounded-2xl bg-black/70 backdrop-blur-xl p-8 text-white shadow-xl">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 rounded-lg bg-purple-600" />
        <h2 className="text-xl font-semibold">Welcome to Forescribe</h2>
      </div>

      <div className="mt-6 space-y-3">
        <ProviderButton label="Continue with Google" />
        <ProviderButton
          label="Continue with Microsoft"
          variant="secondary"
        />
      </div>

      <p className="mt-6 text-center text-xs text-gray-300">
        By clicking Continue, you agree to Forescribe’s
        <span className="underline cursor-pointer"> Terms</span> and
        <span className="underline cursor-pointer"> Privacy Policy</span>.
      </p>
    </div>
    </motion.div>
  );
}
