import { useEffect } from "react";

const DISCORD_INVITE_URL = "https://discord.gg/sq9v2Ptjat";

export default function DiscordRedirect() {
    useEffect(() => {
        window.location.replace(DISCORD_INVITE_URL);
    }, []);

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-[#5865F2] p-4">
            <div className="text-center text-white max-w-md">
                <p className="text-lg sm:text-xl mb-4">
                    Redirigiendo a Discord...
                </p>
                <a
                    href={DISCORD_INVITE_URL}
                    className="underline text-white/90 hover:text-white"
                >
                    Si no eres redirigido, haz clic aquí
                </a>
            </div>
        </div>
    );
}
