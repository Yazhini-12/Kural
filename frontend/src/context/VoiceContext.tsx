
import {
    createContext,
    useContext,
    useState,
    type ReactNode
} from "react";

type VoiceContextType = {
    isMuted: boolean;
    toggleMute: () => void;
};

const VoiceContext = createContext<VoiceContextType | undefined>(undefined);

export function VoiceProvider({ children }: { children: ReactNode }) {

    const [isMuted, setIsMuted] = useState(false);

    const toggleMute = () => {
        setIsMuted(previous => {
            if (!previous && "speechSynthesis" in window) {
                window.speechSynthesis.cancel();
            }

            return !previous;
        });
    };

    return (
        <VoiceContext.Provider value={{ isMuted, toggleMute }}>
            {children}
        </VoiceContext.Provider>
    );
}

export function useVoice() {
    const context = useContext(VoiceContext);

    if (!context) {
        throw new Error("useVoice must be used inside VoiceProvider");
    }

    return context;
}
