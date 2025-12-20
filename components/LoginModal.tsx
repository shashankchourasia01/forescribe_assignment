"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Logo from "@/public/users/logo.png";
import ProviderButton from "./ProviderButoon";

export default function LoginModal() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center">
      
      {/* Top left logo */}
      <div className="fixed top-4 left-6 z-20 flex items-center gap-2 text-white">
        <Image src={Logo} alt="Forescribe" width={38} height={38} />
        <span className="font-semibold text-lg">forescribe</span>
      </div>

      {/* Purple glow background (behind modal) */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-[680px] w-[1080px] rounded-full bg-purple-600/70 blur-[760px]" />
      </div>

      {/* Login modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 w-[90%] max-w-md rounded-2xl bg-black/70 backdrop-blur-xl p-8 text-white shadow-xl"
      >
        {/* Center logo */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white">
            <Image src={Logo} alt="Forescribe logo" width={30} height={30} />
          </div>

          <h2 className="text-lg font-semibold">
            Welcome to Forescribe
          </h2>
        </div>

        {/* Buttons */}
        <div className="mt-6  space-y-3">
          <ProviderButton
            label="Continue with Google"
            icon="https://www.svgrepo.com/show/475656/google-color.svg"
          />
          <ProviderButton
            label="Continue with Microsoft"
            icon="https://www.svgrepo.com/show/452062/microsoft.svg"
            variant="secondary"
          />
        </div>

        {/* Terms */}
        <p className="mt-6 text-center text-xs text-gray-300">
          By clicking Continue with Google/Microsoft, you agree that you
          have read and understood, and agree to Forescribe’s{" "}
          <span className="underline cursor-pointer text-purple-500">
            Terms & Conditions
          </span>{" "}
          and{" "}
          <span className="underline cursor-pointer text-purple-500">
            Privacy Policy
          </span>.
        </p>
      </motion.div>
    </div>
  );
}
