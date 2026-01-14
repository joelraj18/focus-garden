import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "./ui/button";

export function AudioToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Using a soft nature sound placeholder
  // In a real app, this would be a local asset or a better hosted file
  const AUDIO_URL = "https://cdn.pixabay.com/download/audio/2022/03/24/audio_06d85603b3.mp3?filename=forest-wind-and-birds-6881.mp3";

  useEffect(() => {
    audioRef.current = new Audio(AUDIO_URL);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(console.error);
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <Button
      variant="outline"
      size="icon"
      className="rounded-full bg-white/20 hover:bg-white/40 border-none text-white hover:text-white backdrop-blur-sm transition-all"
      onClick={toggleAudio}
    >
      {isPlaying ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
    </Button>
  );
}
