import { useEffect } from "react";

const PAYPAL_URL = "https://paypal.me/spectrasonic117";

export default function PaypalRedirect() {
    useEffect(() => {
        window.location.replace(PAYPAL_URL);
    }, []);

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-[#003087] p-4">
            <div className="text-center text-white max-w-md">
                <p className="text-lg sm:text-xl mb-4">
                    Redirigiendo a PayPal...
                </p>
                <a
                    href={PAYPAL_URL}
                    className="underline text-white/90 hover:text-white"
                >
                    Si no eres redirigido, haz clic aquí
                </a>
            </div>
        </div>
    );
}
