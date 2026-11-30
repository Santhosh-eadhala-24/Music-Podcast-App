interface Graph {
  context: AudioContext;
  analyser: AnalyserNode;
}

const graphs = new WeakMap<HTMLAudioElement, Graph>();

/**
 * Routes the audio element through an AnalyserNode (once per element) and returns it.
 * Once an element is connected, its sound goes through this graph, so the context must be running.
 */
export function getAnalyser(audio: HTMLAudioElement): AnalyserNode | null {
  const existing = graphs.get(audio);
  if (existing) {
    void existing.context.resume();
    return existing.analyser;
  }
  try {
    const context = new AudioContext();
    const source = context.createMediaElementSource(audio);
    const analyser = context.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.8;
    source.connect(analyser);
    analyser.connect(context.destination);
    graphs.set(audio, { context, analyser });
    void context.resume();
    return analyser;
  } catch {
    return null;
  }
}

export function resumeAudioGraph(audio: HTMLAudioElement) {
  void graphs.get(audio)?.context.resume();
}