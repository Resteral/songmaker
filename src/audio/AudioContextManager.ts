import * as Tone from 'tone';

class AudioContextManager {
    private static instance: AudioContextManager;
    private initialized: boolean = false;

    private constructor() { }

    public static getInstance(): AudioContextManager {
        if (!AudioContextManager.instance) {
            AudioContextManager.instance = new AudioContextManager();
        }
        return AudioContextManager.instance;
    }

    public async initialize(): Promise<void> {
        if (this.initialized) return;

        await Tone.start();
        console.log('Audio Context Started');
        this.initialized = true;
    }

    public getContext(): Tone.BaseContext {
        return Tone.getContext();
    }

    public getDestination(): Tone.DestinationClass {
        return Tone.getDestination();
    }
}

export default AudioContextManager.getInstance();
