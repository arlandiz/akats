import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, X, Phone, User, Construction, ShieldCheck } from 'lucide-react';
import { connectVoiceSession, decode, encode, decodeAudioData } from '../services/geminiService';

interface VoiceBotProps {
  onClose: () => void;
}

const VoiceBot: React.FC<VoiceBotProps> = ({ onClose }) => {
  const [isConnecting, setIsConnecting] = useState(true);
  const [isActive, setIsActive] = useState(false);
  const [transcript, setTranscript] = useState<string[]>([]);
  
  const audioContextRef = useRef<{ input: AudioContext; output: AudioContext } | null>(null);
  const sessionPromiseRef = useRef<Promise<any> | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  useEffect(() => {
    startSession();
    return () => stopSession();
  }, []);

  const startSession = async () => {
    try {
      // Input at 16k, Output at 24k as per typical Gemini Live requirements
      const inputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = { input: inputAudioContext, output: outputAudioContext };

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // We initiate connection and handle sending through the promise to avoid race conditions
      const sessionPromise = connectVoiceSession({
        onopen: () => {
          setIsConnecting(false);
          setIsActive(true);
          const source = inputAudioContext.createMediaStreamSource(stream);
          const scriptProcessor = inputAudioContext.createScriptProcessor(4096, 1, 1);
          scriptProcessor.onaudioprocess = (e) => {
            const inputData = e.inputBuffer.getChannelData(0);
            const int16 = new Int16Array(inputData.length);
            for (let i = 0; i < inputData.length; i++) {
              int16[i] = inputData[i] * 32768;
            }
            const pcmData = new Uint8Array(int16.buffer);
            // CRITICAL: Always use sessionPromise to send data to prevent stale closures and race conditions
            sessionPromise.then((session) => {
              session.sendRealtimeInput({ media: { data: encode(pcmData), mimeType: 'audio/pcm;rate=16000' } });
            });
          };
          source.connect(scriptProcessor);
          scriptProcessor.connect(inputAudioContext.destination);
        },
        onmessage: async (message: any) => {
          if (message.serverContent?.outputTranscription) {
            setTranscript(prev => [...prev.slice(-4), `Alex: ${message.serverContent.outputTranscription.text}`]);
          }
          if (message.serverContent?.inputTranscription) {
            setTranscript(prev => [...prev.slice(-4), `You: ${message.serverContent.inputTranscription.text}`]);
          }

          // Handle audio interruptions
          const interrupted = message.serverContent?.interrupted;
          if (interrupted) {
            for (const source of sourcesRef.current.values()) {
              try { source.stop(); } catch (e) {}
              sourcesRef.current.delete(source);
            }
            nextStartTimeRef.current = 0;
          }

          // Handle model audio output
          const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
          if (base64Audio) {
            const outCtx = audioContextRef.current!.output;
            // Schedule smooth playback
            nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outCtx.currentTime);
            const buffer = await decodeAudioData(decode(base64Audio), outCtx, 24000, 1);
            const source = outCtx.createBufferSource();
            source.buffer = buffer;
            source.connect(outCtx.destination);
            source.start(nextStartTimeRef.current);
            nextStartTimeRef.current += buffer.duration;
            sourcesRef.current.add(source);
            source.onended = () => sourcesRef.current.delete(source);
          }
        },
        onerror: (e: any) => console.error("Voice Error", e),
        onclose: () => setIsActive(false),
      });
      sessionPromiseRef.current = sessionPromise;
    } catch (err) {
      console.error("Failed to start voice session", err);
      setIsConnecting(false);
    }
  };

  const stopSession = async () => {
    if (sessionPromiseRef.current) {
      const session = await sessionPromiseRef.current;
      session.close();
    }
    if (audioContextRef.current) {
      audioContextRef.current.input.close();
      audioContextRef.current.output.close();
    }
    sourcesRef.current.forEach(s => {
      try { s.stop(); } catch(e) {}
    });
    sourcesRef.current.clear();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-charcoal/90 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden relative border-4 border-akats">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-charcoal transition-colors">
          <X size={32} />
        </button>

        <div className="p-8 flex flex-col items-center text-center">
          <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 relative ${isActive ? 'bg-akats' : 'bg-gray-200'}`}>
            <Phone size={40} className="text-white" />
            {isActive && (
              <div className="absolute inset-0 rounded-full border-4 border-akats animate-ping opacity-75"></div>
            )}
          </div>

          <h2 className="font-display text-3xl font-bold text-charcoal mb-2">
            {isConnecting ? 'Connecting...' : isActive ? 'Alex is listening' : 'Call ended'}
          </h2>
          <p className="text-gray-500 mb-8 px-4">
            Speak with our AI representative about your project. We can provide service info and book your free estimate in English, Spanish, or Polish.
          </p>

          <div className="w-full bg-gray-50 rounded-xl p-4 mb-8 min-h-[120px] text-left">
            <div className="text-xs font-bold text-gray-400 uppercase mb-2">Live Transcript</div>
            <div className="space-y-2">
              {transcript.length === 0 && <span className="text-gray-300 italic">No activity yet...</span>}
              {transcript.map((line, idx) => (
                <div key={idx} className={`text-sm ${line.startsWith('Alex') ? 'text-akats font-semibold' : 'text-charcoal'}`}>
                  {line}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 w-full mb-8">
            <div className="flex items-center gap-2 text-xs font-bold text-charcoal bg-gray-100 p-3 rounded-lg">
              <ShieldCheck size={16} className="text-akats" /> Licensed & Insured
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-charcoal bg-gray-100 p-3 rounded-lg">
              <Construction size={16} className="text-akats" /> Free Estimates
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-full bg-charcoal text-white py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-black transition-all flex items-center justify-center gap-2"
          >
            <MicOff size={20} /> End Consultation
          </button>
        </div>
      </div>
    </div>
  );
};

export default VoiceBot;