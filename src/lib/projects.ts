export type Media =
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'video'; src: string; caption?: string; poster?: string; loop?: boolean }
  | { type: 'youtube'; id: string; title: string; caption?: string };

export type Project = {
  slug: string;
  title: string;
  blurb: string;
  status: 'Shipped' | 'In progress';
  role: string;
  stack: string[];
  highlights: string[];
  links: { label: string; href: string }[];
  media?: Media[];
  demo?: 'mnist'
};

export const projects: Project[] = [
  {
    slug: 'photon-mapping',
    title: 'Real-time photon mapping renderer',
    blurb: 'GPU photon tracing with animated water caustics, about 32 ms per frame.',
    status: 'Shipped',
    role: 'Three-person team, CS 420 final project',
    stack: ['C++', 'OpenGL', 'GLSL compute shaders'],
    highlights: [
      'Photons are traced iteratively in compute shaders, one per thread, with Russian roulette and a bounce cap instead of recursion.',
      'A uniform grid built with one atomic exchange per photon makes nearby-photon lookups fast.',
      'Animated water uses Snell and Fresnel refraction to focus light into caustics on the floor.',
      'Next: fog and weather with ray marching, and a WebGPU port so macOS teammates can run it.'
    ],
    links: [],
    media: [ { type: 'image', src: 'media/real_photon.jpg', alt: 'Rendered Photon Mapping', caption: 'Rendered Photon Mapping result' },
      {type: 'image', src: 'media/basis.jpg', alt: 'Raster Picture', caption: 'Basis representation' },
      {type: 'image', src: 'media/photons.jpg', alt: 'Photon Dots', caption: 'Photon distribution' }
     ]
  },
  {
    slug: 'crazyflie-digital-twin',
    title: 'Crazyflie digital twin',
    blurb: 'A Gazebo simulation of a Crazyflie drone that flies from the same ROS 2 commands as the real one.',
    status: 'In progress',
    role: 'Undergraduate researcher, CATT Lab (SALA4 project). Top committer on the lab repo, 30 of 112 commits.',
    stack: ['ROS 2', 'Gazebo', 'Python', 'Crazyswarm2', 'cflib'],
    highlights: [
      'Wrote the ROS 2 driver that lets Crazyswarm2 fly the simulated drone in Gazebo.',
      'Modeled motor PWM to thrust as a quadratic and tuned the drone\u2019s SDF physics model to match.',
      'Built thrust-versus-PWM test scripts and a PID tuning script for position control.',
      'Logged Gazebo odometry and motor RPM to compare simulated and real flights.',
      'Wrote setup and build scripts so a new lab computer can run the stack.'
    ],
    links: [
      { label: 'Lab repository', href: 'https://github.com/USC-CATT/sala4_crazyflie' },
      { label: 'My commits', href: 'https://github.com/USC-CATT/sala4_crazyflie/commits/main?author=SxMxG' }
    ]
  },
  {
    slug: 'eeg-music',
    title: 'EEG music preference decoding',
    blurb: 'Finding patterns in brain activity recorded while people listen to songs they like or know.',
    status: 'Shipped',
    role: 'Project lead, Neurotech@USC',
    stack: ['Python', 'PsychoPy', 'SciPy', 'scikit-learn', 'hmmlearn', 'Spotify API'],
    highlights: [
      'PsychoPy plays each song and sends event markers over serial, so EEG segments line up with songs.',
      'Features come from Welch power spectra, including alpha-band power, across 7 channels, reduced with PCA.',
      'OPTICS and HDBSCAN clustering and a hidden Markov model look for recurring brain states.',
      'Each state is matched with Spotify genre data to see which genres go with liked and known songs.'
    ],
    links: []
  },
  {
    slug: 'quadcopter',
    title: 'ESP32 quadcopter firmware',
    blurb: 'Flight firmware that reached stabilized flight, built with a friend.',
    status: 'Shipped',
    role: 'Co-built firmware',
    stack: ['C++', 'ESP32', 'FreeRTOS', 'I2C'],
    highlights: [
      'FreeRTOS tasks split motor output and telemetry across the ESP32 cores.',
      'Four motors driven with LEDC PWM; an MPU6050 IMU read over 400 kHz I2C.',
      'Live gyro and accelerometer data streamed to a browser over WebSockets.',
      'The source code is in a private repository.'
    ],
    links: []
  },
  {
    slug: 'trojan-bites',
    title: 'Trojan Bites',
    blurb: 'A recipe-sharing web app. I wrote the backend.',
    status: 'Shipped',
    role: 'Backend, with teammates on the frontend',
    stack: ['Java', 'Spring Boot', 'MySQL', 'JDBC'],
    highlights: [
      'REST endpoints for signup, login (BCrypt-hashed passwords) and recipe submit, fetch and delete.',
      'JDBC prepared statements; tags, ingredients and steps stored as JSON columns.',
      'Served a Next.js frontend built by teammates.'
    ],
    links: [{ label: 'Source', href: 'https://github.com/mykechen/csci201' }]
  },
  {
    slug: 'guessc',
    title: 'Guessc',
    blurb: 'A GeoGuessr-style guessing game for USC, built for the Daily Trojan.',
    status: 'Shipped',
    role: 'Wrote all of the code, for the Daily Trojan\u2019s online games',
    stack: ['SvelteKit', 'JavaScript', 'Canvas', 'GitHub Actions'],
    highlights: [
      'Players see a Daily Trojan photo of a USC building and click where it is on a campus map drawn on a canvas.',
      'The score falls off with distance, out of 5,000, and a line shows how far off the guess was.',
      'Each round has a two-minute timer.',
      'Prerendered as a static site and deployed to GitHub Pages by a GitHub Actions workflow.'
    ],
    links: [
      { label: 'Play it', href: 'https://dailytrojan-online.github.io/Guessc/' },
      { label: 'Source', href: 'https://github.com/DailyTrojan-Online/Guessc' }
    ]
  },
  {
    slug: 'k3s-testbed',
    title: 'Distributed computing testbed',
    blurb: 'A 10-node k3s cluster deployed with Ansible for networking research.',
    status: 'Shipped',
    role: 'Undergraduate researcher, Autonomous Networks Research Group',
    stack: ['k3s', 'Ansible', 'Tailscale', 'Pathload'],
    highlights: [
      'Automated deployment across Linux machines with Ansible, SSH and a Tailscale VPN.',
      'Measured bandwidth between nodes to support network-aware scheduling experiments.'
    ],
    links: []
  },
  {
    slug: 'wheelchair-interface',
    title: 'EEG Controlled BCI Wheelchair',
    blurb: 'Emulating a Hall-sensor joystick over I2C so a chair can take wireless input to use EEG to control the Wheelchair',
    status: 'In progress',
    role: 'Project Lead and Hardware Lead',
    stack: ['C++', 'I2C', 'RP2040 / ESP32'],
    highlights: [
      'Captured the controller’s I2C traffic to work out the sensor’s command protocol.',
      'The ESP32 prototype hit timing limits on repeated-start reads, so I am moving to a Pico 2 W with a hardware read-request interrupt.'
    ],
    links: []
  },
  {
    slug: 'mnist-demo',
    title: 'Convolutional Neural Network From Scratch in C++',
    blurb: 'A convolutional neural network I wrote from scratch in C++, trained on MNIST. Draw a digit to see what it predicts',
    status: 'Shipped',
    role: 'Solo',
    stack: ['C++','Svelte','WebAssembly'],
    highlights:[
      'Compartmentalized each type of layer in their own header file',
      'First made a neural network to test out idea then went further to Convolutional Neural Network'
    ],
    links:[
      {label:"Github repo",href:'https://github.com/SxMxG/browser_mnist'}
    ],
    demo:'mnist'
  }
];

// Export each part or assembly from SolidWorks as .glb (File > Save As > Extended Reality (*.GLB)),
// put the file in static/models/ with exactly the name below, and it shows up in the 3D lab.
// Add or remove lines here to change what the lab shows.
export const models = [
  { file: 'lightsaber.glb', title: "Anakin's lightsaber", note: 'Fan model of the Star Wars prop.' },
  { file: 'keyblade.glb', title: 'Keyblade', note: 'Fan model from Kingdom Hearts.' },
  { file: 'king.glb', title: 'Chess king', note: 'Part of a chess set I modeled.' },
  { file: 'bishop.glb', title: 'Chess bishop', note: 'Part of a chess set I modeled.' },
  { file: 'pawn.glb', title: 'Chess pawn', note: 'Part of a chess set I modeled.' }
  // Uncomment each line once its .glb is in static/models/ (see static/models/README.md):
  // { file: 'gameboy-sp.glb', title: 'Game Boy SP', note: 'Top shell, base and bumpers, modeled as an assembly.' },
  // { file: 'rubiks-cube.glb', title: "Rubik's cube", note: 'Core, centers, edges and corners, modeled as an assembly.' },
  // { file: 'firestick-remote.glb', title: 'Fire TV remote', note: 'Drag to rotate, scroll to zoom.' },
  // { file: 'lamp.glb', title: 'Lamp', note: 'Drag to rotate, scroll to zoom.' },
  // { file: 'usb.glb', title: 'USB drive', note: 'Drag to rotate, scroll to zoom.' },
  // { file: 'drone.glb', title: 'Quadcopter frame', note: 'Drag to rotate, scroll to zoom.' }
];
