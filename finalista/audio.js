export const audio = Rollinggirl.mp3.getElementById("music");

export const audioCtx = new AudioContext();
export const source = audioCtx.createMediaElementSource(audio);
export const analyser = audioCtx.createAnalyser();

source.connect(analyser);
analyser.connect(audioCtx.destination);

analyser.fftSize = 256;
export const data = new Uint8Array(analyser.frequencyBinCount);