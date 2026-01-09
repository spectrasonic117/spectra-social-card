import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, X } from "lucide-react";

const DiscordIcon = () => (
    <svg
        viewBox="0 0 24 24"
        className="w-16 h-16 md:w-20 md:h-20"
        fill="currentColor"
    >
        <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
    </svg>
);

export default function DiscordModal({ isOpen, onClose, discordUsername }) {
    const [copied, setCopied] = useState(false);
    const [showThanks, setShowThanks] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(discordUsername);
            setCopied(true);

            // Show feedback
            setTimeout(() => {
                setCopied(false);
                setShowThanks(true);
            }, 1500);

            // Close modal after showing thanks
            setTimeout(() => {
                setShowThanks(false);
                onClose();
            }, 3500);
        } catch (err) {
            console.error("Error copying to clipboard:", err);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{
                            type: "spring",
                            damping: 25,
                            stiffness: 300,
                        }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    >
                        <motion.div className="relative w-full max-w-sm md:max-w-md">
                            {/* Main Content Card */}
                            <AnimatePresence mode="wait">
                                {!showThanks ? (
                                    <motion.div
                                        key="content"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="backdrop-blur-xl bg-gradient-to-br from-[#5865F2]/20 to-[#5865F2]/10 border border-[#5865F2]/30 rounded-3xl p-8 shadow-2xl"
                                    >
                                        {/* Close Button */}
                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={onClose}
                                            className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-all duration-200"
                                        >
                                            <X className="w-5 h-5 text-white/60 hover:text-white" />
                                        </motion.button>

                                        {/* Discord Logo */}
                                        <motion.div
                                            initial={{ scale: 0.8, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            transition={{
                                                delay: 0.1,
                                                duration: 0.4,
                                            }}
                                            className="flex justify-center mb-6"
                                        >
                                            <div className="text-[#5865F2]">
                                                <DiscordIcon />
                                            </div>
                                        </motion.div>

                                        {/* Title */}
                                        <motion.h2
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{
                                                delay: 0.15,
                                                duration: 0.4,
                                            }}
                                            className="text-2xl md:text-3xl font-bold text-white text-center mb-4"
                                        >
                                            ¡Conectémonos!
                                        </motion.h2>

                                        {/* Description */}
                                        <motion.p
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{
                                                delay: 0.2,
                                                duration: 0.4,
                                            }}
                                            className="text-white/70 text-center text-sm md:text-base mb-8 leading-relaxed"
                                        >
                                            Envíame un mensaje directo en
                                            Discord. Copia mi usuario y búscame
                                            en la plataforma.
                                        </motion.p>

                                        {/* Username Display */}
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{
                                                delay: 0.25,
                                                duration: 0.4,
                                            }}
                                            className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6 text-center"
                                        >
                                            <p className="text-white/50 text-xs md:text-sm mb-2 uppercase tracking-wide">
                                                Mi usuario de Discord
                                            </p>
                                            <p className="text-white text-lg md:text-xl font-mono font-bold break-all">
                                                {discordUsername}
                                            </p>
                                        </motion.div>

                                        {/* Copy Button */}
                                        <motion.button
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{
                                                delay: 0.3,
                                                duration: 0.4,
                                            }}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={handleCopy}
                                            className={`w-full py-3 px-4 rounded-xl font-medium text-base md:text-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                                                copied
                                                    ? "bg-emerald-500/80 text-white shadow-lg shadow-emerald-500/30"
                                                    : "bg-[#5865F2] hover:bg-[#4752C4] text-white shadow-lg shadow-[#5865F2]/30"
                                            }`}
                                        >
                                            {copied ? (
                                                <>
                                                    <Check className="w-5 h-5" />
                                                    <span>¡Copiado!</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Copy className="w-5 h-5" />
                                                    <span>Copiar Usuario</span>
                                                </>
                                            )}
                                        </motion.button>
                                    </motion.div>
                                ) : (
                                    /* Thanks Message */
                                    <motion.div
                                        key="thanks"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="backdrop-blur-xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/10 border border-emerald-500/30 rounded-3xl p-8 shadow-2xl flex flex-col items-center justify-center text-center"
                                    >
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{
                                                type: "spring",
                                                damping: 20,
                                                stiffness: 300,
                                            }}
                                            className="mb-4 p-3 bg-emerald-500/20 rounded-full"
                                        >
                                            <Check className="w-12 h-12 text-emerald-400" />
                                        </motion.div>

                                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                                            ¡Gracias!
                                        </h3>

                                        <p className="text-white/70 text-sm md:text-base mb-4">
                                            Espero tu mensaje en Discord. ¡Nos
                                            vemos pronto!
                                        </p>

                                        <motion.div
                                            animate={{ opacity: [1, 0.5, 1] }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                            }}
                                            className="text-emerald-400 text-3xl"
                                        >
                                            ✨
                                        </motion.div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
