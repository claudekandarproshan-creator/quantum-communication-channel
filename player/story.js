// story.js — the fixed, linear order of the story and the fallback narration.
// Order is strict: viewers can only go Forward, Back or Replay; they cannot jump.
// `fallback` lists older scene folders used until scenes/<nn>-*/ lands on main.
// `narration` is used for captions (and optional browser text-to-speech) when no
// scripts/<nn>-*.{json,vtt,md,txt} file exists for that checkpoint.

export const STORY = [
  {
    id: '00', title: 'Meet Alice, Bob and Eve', color: 0x4cc3ff,
    fallback: [],
    narration: [
      'BIT Chennai. Exam week.',
      'Alice and Bob are faculty coordinators. Tonight Alice must send the answer key to Bob.',
      'Eve is a hacker who wants that answer key for herself.',
      'Alice will not trust an ordinary channel. She will send the key on single photons of light.'
    ]
  },
  {
    id: '01', title: 'BB84: Eve intercepts the photons', color: 0xff5a7a,
    fallback: [],
    narration: [
      'Alice turns the answer key into bits, and every bit into a polarised photon.',
      'For each photon she picks a basis at random: straight, plus, or diagonal, cross.',
      'Eve cuts the fibre. She measures each photon and sends a fresh one to Bob.',
      'But Eve has to guess the basis. Half the time she guesses wrong, and the photon she resends is changed.',
      'Bob measures, then Alice and Bob compare bases in public and keep only the matching rounds.',
      'They check a sample of those bits. About one in four do not match. Someone was listening.',
      'Alice and Bob throw the key away. Eve learns nothing useful.'
    ]
  },
  {
    id: '02', title: 'B92: two states are enough', color: 0xffb84c,
    fallback: ['../part3-b92-vs-bb84/index.html'],
    narration: [
      'Alice tries a leaner protocol, B92. She uses only two states: zero and plus.',
      'Bob keeps a bit only when his result rules one of those states out.',
      'He keeps fewer bits, about a quarter instead of a half, but the ones he keeps are certain.',
      'If Eve interferes, errors appear in those certain bits, and she is caught again.'
    ]
  },
  {
    id: '03', title: 'E91: entanglement beats Eve', color: 0xb56bff,
    fallback: ['../part2-e91-eavesdrop/index.html'],
    narration: [
      'Now a source sends Alice and Bob halves of entangled photon pairs.',
      'Nobody prepares the key in advance. It is created when Alice and Bob measure.',
      'They test some pairs with the CHSH Bell test. Untouched pairs give S near 2.83, above the classical limit of 2.',
      'When Eve tampers, S falls toward 2. The physics itself shows she was there.',
      'That is the advantage of E91 over BB84: security is checked by Bell violation, not only by error rate.'
    ]
  },
  {
    id: '04', title: 'Earth to Moon: entanglement at any distance', color: 0x7cf0c8,
    fallback: ['../part1-entanglement/index.html'],
    narration: [
      'One photon of an entangled pair stays on Earth. Its partner travels to the Moon.',
      'Measure them in the same orientation and the results always agree, however far apart they are.',
      'Alice and Bob each hold one, and change their orientation in ways Eve cannot predict.',
      'Entanglement cannot send a message by itself, but it gives both sides the same secret randomness.'
    ]
  },
  {
    id: '05', title: 'Applications: the bitstream under attack', color: 0x5ad1ff,
    fallback: [],
    narration: [
      'Alice and Bob now protect the exam file with their quantum key, using AES-GCM encryption.',
      'Eve attacks the stream of bits on the way.',
      'Watch the input and output streams side by side. Every bit Eve flips shows up as a difference.',
      'Authentication fails, and Bob refuses to open a tampered paper.'
    ]
  },
  {
    id: '06', title: 'Trusted nodes: the relay network', color: 0x9bff6b,
    fallback: [],
    narration: [
      'The exam centre is too far for one link, so a trusted university relay sits in the middle.',
      'Alice and the relay make one key. The relay and Bob make another.',
      'The relay unlocks the session key with the first and locks it again with the second.',
      'For that moment the relay can read the key, so the relay building itself must be secure.',
      'Everything we have learned, BB84, B92, E91, and QBER checks, comes together here.'
    ]
  },
  {
    id: '07', title: 'QRNG: where the randomness comes from', color: 0xffe36b,
    fallback: [],
    narration: [
      'Every basis choice in this story needs true randomness.',
      'A quantum random number generator sends photons at a beam splitter. Each one goes left or right by pure chance.',
      'A balanced stream like zero one zero one can still be predictable, so statistics alone never prove quantum origin.'
    ]
  }
];
