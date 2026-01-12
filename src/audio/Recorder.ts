import * as Tone from 'tone';

export class Recorder {
    private recorder: Tone.Recorder;
    private mic: Tone.UserMedia;
    private isRecording: boolean = false;

    constructor() {
        this.recorder = new Tone.Recorder();
        this.mic = new Tone.UserMedia();

        // Connect mic to recorder
        this.mic.connect(this.recorder);
    }

    public async openMic() {
        await this.mic.open();
        console.log('Mic opened');
    }

    public async start() {
        if (this.mic.state !== 'started') {
            await this.openMic();
        }
        this.recorder.start();
        this.isRecording = true;
    }

    public async stop(): Promise<AudioBuffer> {
        const recording = await this.recorder.stop();
        this.isRecording = false;

        // Convert Blob to AudioBuffer
        const arrayBuffer = await recording.arrayBuffer();
        const audioContext = Tone.getContext().rawContext;
        return await audioContext.decodeAudioData(arrayBuffer);
    }

    public getIsRecording() {
        return this.isRecording;
    }
}
