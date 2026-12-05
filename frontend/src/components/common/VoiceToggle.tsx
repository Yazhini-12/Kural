
import { Volume2, VolumeX } from "lucide-react";
import { useState } from "react";
import "./VoiceToggle.css";

function VoiceToggle() {
    const [isMuted, setIsMuted] = useState(false);

    const toggleVoice = () => {
        const nextMuted = !isMuted;
        setIsMuted(nextMuted);

        if (nextMuted && "speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
    };

    return (
        <button
            className={`voice-toggle ${isMuted ? "muted" : ""}`}
            type="button"
            onClick={toggleVoice}
            aria-label={isMuted ? "Enable voice" : "Disable voice"}
            aria-pressed={isMuted}
            title={isMuted ? "Enable voice" : "Disable voice"}
        >
            {isMuted ? <VolumeX size={21} /> : <Volume2 size={21} />}
        </button>
    );
}

export default VoiceToggle;