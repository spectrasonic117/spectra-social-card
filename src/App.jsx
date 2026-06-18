import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import DiscordRedirect from "./pages/DiscordRedirect";
import PaypalRedirect from "./pages/PaypalRedirect";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/discord" element={<DiscordRedirect />} />
                <Route path="/paypal" element={<PaypalRedirect />} />
            </Routes>
        </BrowserRouter>
    );
}
