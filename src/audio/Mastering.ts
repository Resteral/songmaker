import * as Tone from 'tone';

export class MasteringChain {
    private limiter: Tone.Limiter;
    private compressor: Tone.Compressor;
    private input: Tone.Gain;

    constructor() {
        this.limiter = new Tone.Limiter(-1); // Limit at -1dB
        this.compressor = new Tone.Compressor({
            threshold: -20,
            ratio: 4,
            attack: 0.003,
            release: 0.25
        });

        this.input = new Tone.Gain(1);

        // Chain: Input -> Compressor -> Limiter -> Destination
        this.input.chain(this.compressor, this.limiter, Tone.Destination);
    }

    public getInputNode() {
        return this.input;
    }

    public setVolume(db: number) {
        Tone.Destination.volume.value = db;
    }
}

export const masteringChain = new MasteringChain();
