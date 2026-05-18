export interface AlgorithmData {
  id: string;
  name: string;
  tagline: string;
  problem: {
    title: string;
    description: string;
    example: string;
  };
  visualScene: string;
  userInteraction: string;
  stepByStep: {
    title: string;
    description: string;
  }[];
  internalMechanics: string;
  mathematics: {
    formula: string;
    explanation: string;
  };
  productionUseCases: string[];
  failureScenarios: string;
  optimization: string;
  advanced: string;
  challenge: string;
}

export const dijkstraData: AlgorithmData = {
  id: "dijkstra",
  name: "Dijkstra's Algorithm",
  tagline: "The organic emergence of the shortest path.",
  problem: {
    title: "The Routing Problem",
    description: "Imagine thousands of delivery vehicles trying to avoid traffic in a sprawling city. They need to find the absolute fastest route from warehouse to destination, accounting for varying speeds and road closures. How does a system navigate a complex web of possibilities instantly?",
    example: "GPS routing, network packet synchronization."
  },
  visualScene: "A glowing, interconnected web of city intersections. As the algorithm starts, a pulse of energy radiates from the starting node. Glowing particles (representing the search wave) travel along the paths, lighting up edges. Shorter, faster paths pulse with bright blue energy, while longer paths slowly fade out.",
  userInteraction: "Drag nodes to change distances dynamically. Introduce 'traffic jams' (increase edge weight) by clicking edges and watch the glowing path instantly re-route like water flowing around a rock.",
  stepByStep: [
    { title: "Initialize", description: "Set the distance to the starting point as 0 and all other points as infinity. The origin starts to glow." },
    { title: "Explore", description: "Look at all immediate neighbors. Calculate their distance from the start." },
    { title: "Settle", description: "Lock in the shortest known path. That node is now 'settled' and pulses brightly." },
    { title: "Expand", description: "From the newly settled node, repeat the exploration. The wave expands outward." }
  ],
  internalMechanics: "Under the hood, this is managed by a Priority Queue (often a Min-Heap). As the wave expands, it constantly asks the queue: 'Which node is currently the closest that I haven't settled yet?' This keeps the search focused on promising paths rather than blindly exploring everywhere.",
  mathematics: {
    formula: "dist[v] = min(dist[v], dist[u] + weight(u, v))",
    explanation: "This is the 'relaxation' step. It simply asks: 'Is the distance to my neighbor `v` shorter if I go through my current node `u`?' If yes, update the path. It’s an organic settling of values until minimums are found."
  },
  productionUseCases: ["Google Maps routing", "OSPF routing protocol in network routers", "AI pathfinding in games"],
  failureScenarios: "If negative weights (like a 'time machine' road) exist, Dijkstra gets trapped in an infinite loop of thinking it can keep getting shorter paths by repeating the negative cycle. The wave would endlessly circle, draining system resources.",
  optimization: "For massive graphs, we use A* (adding a heuristic like straight-line distance) to pull the wave directly toward the target, instead of expanding in all directions equally. We also use Bidirectional Search—starting waves from both the start and end simultaneously.",
  advanced: "Consider dynamic edge weights that change continuously over time (like real-time traffic).",
  challenge: "Can you create a graph where the algorithm explores almost every node before finding the target?"
};

export const bezierData: AlgorithmData = {
  id: "bezier",
  name: "Bézier Curves",
  tagline: "Sculpting motion through mathematical tension.",
  problem: {
    title: "The Problem of Smoothness",
    description: "Computers only know straight lines and discrete pixels. How do we tell a machine to draw a perfectly smooth curve, like the side of a sports car or the arc of an animated bouncing ball, using only a few control points?",
    example: "Vector graphics rendering, animation easing, robotics motion planning."
  },
  visualScene: "Three floating anchor points connected by thin, tense laser lines. As time moves, an invisible slider moves along these lines, drawing a glowing, sweeping arc through the air. The lines act like magnetic tethers, pulling the curve without ever letting it touch them.",
  userInteraction: "Drag the glowing anchor points in 3D space. Watch the tension lines stretch and the resulting curve instantly adapt, snapping into beautiful mathematical arcs. Adjust the 'time' slider to see the interpolation happen step-by-step.",
  stepByStep: [
    { title: "The Anchors", description: "Define start, end, and control points that act as gravity wells for the curve." },
    { title: "Linear Interpolation", description: "Imagine a point moving steadily from the start to the control point, and another moving from the control point to the end." },
    { title: "Recursive Interpolation", description: "Now, connect those two moving points with a new line, and put a final moving point on *that* line. This final point traces the perfect curve." }
  ],
  internalMechanics: "This process of recursive linear interpolation is called De Casteljau's algorithm. It elegantly breaks down complex curved motion into a series of simple, simultaneous straight-line movements, perfect for a computer to calculate rapidly.",
  mathematics: {
    formula: "B(t) = (1-t)^2 P_0 + 2(1-t)t P_1 + t^2 P_2",
    explanation: "This is a quadratic Bézier curve. `t` is time (from 0 to 1). As `t` increases, the influence of the start point `P_0` fades, the control point `P_1` peaks in influence in the middle, and the end point `P_2` takes over at the end."
  },
  productionUseCases: ["SVG and typography (fonts)", "Framer Motion animation easing", "CNC milling machine paths"],
  failureScenarios: "If you add too many control points (high-degree curves), the curve becomes computationally expensive and mathematically unstable—it can 'wiggle' wildly, a phenomenon known as Runge's phenomenon. This is why we link multiple simple cubic curves together (splines) instead.",
  optimization: "To render these curves efficiently on a GPU, we don't calculate every tiny step. We use recursive subdivision: splitting the curve in half until the segments are so small they are practically straight lines, then handing those lines to the graphics card.",
  advanced: "Explore 3D surfaces created by sweeping Bézier curves (NURBS).",
  challenge: "Can you arrange 4 points to create a curve that perfectly crosses over itself (a loop)?"
};

export const fourierData: AlgorithmData = {
  id: "fourier",
  name: "Fourier Transform",
  tagline: "Decomposing chaos into invisible harmonics.",
  problem: {
    title: "The Signal Chaos",
    description: "A microphone records a crowded room: hundreds of voices, music, and background noise all mixed into a single messy, chaotic squiggly line. How do we isolate just the singer's voice, or compress this data so it can be streamed instantly over the internet?",
    example: "MP3 compression, image processing (JPEG), noise cancellation."
  },
  visualScene: "A jagged, chaotic 3D wave represents incoming data. Suddenly, it shatters. The chaos elegantly separates into dozens of perfect, smooth, undulating sine waves of varying sizes and speeds, spiraling out like planetary orbits. They are the hidden 'ingredients' of the original noise.",
  userInteraction: "Draw a chaotic squiggly line. Watch the engine instantly break it apart into rotating circles (epicycles). Mute specific frequencies and watch the original jagged line smooth out, instantly demonstrating how audio compression throws away data.",
  stepByStep: [
    { title: "The Complex Signal", description: "Start with a messy, time-based signal (like a soundwave)." },
    { title: "Wrapping the Signal", description: "Wrap this signal around a circle, rotating it at different speeds (frequencies)." },
    { title: "Center of Mass", description: "For most speeds, the wrapped signal is a mess, and its center of mass is zero. But when the rotation speed exactly matches a frequency hidden *inside* the signal, the signal piles up on one side of the circle, shifting the center of mass outward." },
    { title: "Extracting the Frequency", description: "That shift is the 'spike' in the frequency domain. We found an ingredient!" }
  ],
  internalMechanics: "The Fast Fourier Transform (FFT) algorithm optimizes this. Instead of checking every frequency one by one, it cleverly divides the signal into smaller and smaller pieces, calculating the pieces and combining them. It turns an incredibly slow process (O(N^2)) into a lightning-fast one (O(N log N)), changing the world.",
  mathematics: {
    formula: "X(k) = sum( x(n) * e^(-i * 2pi * k * n / N) )",
    explanation: "The `e^(-i * ...)` part is Euler's formula, which is mathematically 'wrapping' the signal around a circle in the complex plane. We are literally multiplying the signal by a spinning wheel to find resonance."
  },
  productionUseCases: ["Shazam music recognition", "JPEG image compression", "MRI machines scanning bodies"],
  failureScenarios: "The Uncertainty Principle: You cannot have both perfect time resolution and perfect frequency resolution. If you analyze a very short audio clip, the Fourier Transform gets 'blurry' and can't accurately tell you what frequencies are in it.",
  optimization: "The FFT (Fast Fourier Transform) is the ultimate optimization. By using a divide-and-conquer strategy, it exploits the symmetry of sine waves. It's often called the most important algorithmic discovery of the 20th century.",
  advanced: "Look into Wavelet Transforms, which solve the uncertainty problem by using short, localized waves instead of infinite sine waves.",
  challenge: "Can you create a square wave by adding together only smooth sine waves?"
};

export const allAlgorithms = [dijkstraData, bezierData, fourierData];
