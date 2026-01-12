import * as Tone from 'tone';
import { masteringChain } from './Mastering';

export class TrackChannel {
    public panner: Tone.Panner;
    public volume: Tone.Volume;
    public solo: Tone.Solo;

    constructor() {
        this.solo = new Tone.Solo();
        this.panner = new Tone.Panner(0);
        this.volume = new Tone.Volume(0);

        // Chain: Input(implicitly the player connects here) -> Volume -> Panner -> Solo -> Mastering Input
        this.volume.chain(this.panner, this.solo, masteringChain.getInputNode());
    }

    public getInputNode() {
        return this.volume;
    }
}

export class Mixer {
    private channels: Map<string, TrackChannel> = new Map();

    public createChannel(trackId: string): TrackChannel {
        const channel = new TrackChannel();
        this.channels.set(trackId, channel);
        return channel;
    }

    public getChannel(trackId: string) {
        return this.channels.get(trackId);
    }

    // "Auto-Mix" logic (simplified for now)
    // could analyze RMS and adjust volumes
    public autoBalance() {
        // Placeholder for smarter logic
        console.log("Auto-balancing levels...");
        this.channels.forEach(channel => {
            channel.volume.volume.value = -3; // Safety margin
        });
    }
}

export const mixer = new Mixer();
