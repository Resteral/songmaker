import * as Tone from 'tone';
import type { Clip } from '../types';
import audioContextManager from './AudioContextManager';
import { mixer } from './Mixer';

class AudioEngine {
    private players: Map<string, Tone.Player> = new Map();
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    // private tracks: Map<string, Track> = new Map();

    constructor() {
        audioContextManager.initialize();
    }

    public async loadClip(clip: Clip, trackId: string) {
        // ensure track channel exists
        let channel = mixer.getChannel(trackId);
        if (!channel) {
            channel = mixer.createChannel(trackId);
        }

        const player = new Tone.Player(clip.buffer);
        player.connect(channel.getInputNode());

        // Schedule play
        player.sync().start(clip.startTime, clip.offset, clip.duration);

        this.players.set(clip.id, player);
    }

    public updateClipParams(clip: Clip) {
        const player = this.players.get(clip.id);
        if (player) {
            player.unsync();
            player.sync().start(clip.startTime, clip.offset, clip.duration);
        }
    }

    public play() {
        audioContextManager.initialize();
        if (Tone.Transport.state !== 'started') {
            Tone.Transport.start();
        }
    }

    public pause() {
        Tone.Transport.pause();
    }

    public stop() {
        Tone.Transport.stop();
    }

    public getTransport() {
        return Tone.Transport;
    }
}

export const audioEngine = new AudioEngine();
