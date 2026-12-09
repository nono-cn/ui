import { type ComponentDocConfig } from '@docs/config/component-docs'
import { Transcription, transcriptionDefaults, transcriptionSegmentStates } from '@nono/ui'

const segments = [
  { text: 'Welcome back to the show.', startSecond: 0, endSecond: 2.4 },
  { text: 'Today we talk about building interfaces', startSecond: 2.4, endSecond: 5.1 },
  { text: 'that work with a keyboard,', startSecond: 5.1, endSecond: 6.8 },
  { text: 'a screen reader', startSecond: 6.8, endSecond: 8.2 },
  { text: 'and a mouse alike.', startSecond: 8.2, endSecond: 10 },
]

const longSegments = [
  ...segments,
  {
    text: 'Our first guest has spent ten years on design systems.',
    startSecond: 10,
    endSecond: 13.5,
  },
  {
    text: 'She will tell us what she would do differently today.',
    startSecond: 13.5,
    endSecond: 17,
  },
  { text: 'After the break, we take your questions.', startSecond: 17, endSecond: 20 },
  { text: 'Send them in while you listen.', startSecond: 20, endSecond: 22.5 },
]

const times = ['0', '3', '7', '9.5', '12', '15', '18', '21']

const segmentContext = `{
  segment: TranscriptionSegment
  index: number
  state: TranscriptionSegmentState
}`

const transcription: ComponentDocConfig = {
  slug: 'transcription',
  title: 'Transcription',
  description:
    'Shows a transcript that follows the audio: the playing segment stands out, and a click seeks to it.',
  component: Transcription,
  usage: [
    {
      title: 'Basic usage',
      description:
        'Pass the segments, each with its text and its start and end in seconds, and the playback position in currentTime. The segment playing is highlighted, the ones heard are muted and the ones to come are fainter. Transcription plays no audio: update currentTime from your player.',
      controls: [
        {
          key: 'time',
          label: 'Current time',
          type: 'select',
          options: times.slice(0, 5),
          default: '3',
        },
      ],
      props: (state) => ({ segments, currentTime: Number(state.time), class: 'max-w-md' }),
    },
  ],
  examples: [
    {
      title: 'Seek',
      description:
        'With seekable, each segment is a button: a click, or Enter or Space, emits seek with the start of the segment. Move your player there. Without currentTime, the transcript also moves its own highlight.',
      props: () => ({ segments, defaultCurrentTime: 3, seekable: true, class: 'max-w-md' }),
      handlers: [
        {
          event: 'seek',
          name: 'seek',
          source: "const seek = (seconds: number) => console.log('Seek to', seconds)",
          handler: (seconds: number) => console.log('Seek to', seconds),
        },
      ],
    },
    {
      title: 'Scroll',
      description:
        'Give a long transcript a height and overflow. When the playing segment leaves the box, the box scrolls it to a third of its height, smoothly unless reduced motion is on. Only the box scrolls, never the page.',
      controls: [
        { key: 'time', label: 'Current time', type: 'select', options: times, default: '0' },
      ],
      props: (state) => ({
        segments: longSegments,
        currentTime: Number(state.time),
        class: 'max-h-28 max-w-md overflow-y-auto',
      }),
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'Transcription renders a div with one span per segment. Attributes passed to Transcription reach that div.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          [
            'role="button"',
            'Segment',
            'With seekable, each segment is a button named by its text. Without it, role="none" keeps it plain text.',
          ],
          ['aria-current="true"', 'Segment', 'The playing segment, with seekable.'],
        ],
      },
    },
    {
      title: 'Keyboard',
      description:
        'With seekable, the transcript is one tab stop, on the playing segment or else the last one started. Without it, no segment takes focus.',
      table: {
        columns: ['Key', 'Action'],
        rows: [
          ['Tab', 'Focuses the playing segment, or the last one started.'],
          ['ArrowRight', 'Focuses the next segment; the previous one in right-to-left text.'],
          ['ArrowLeft', 'Focuses the previous segment; the next one in right-to-left text.'],
          ['Home', 'Focuses the first segment.'],
          ['End', 'Focuses the last segment.'],
          ['Enter / Space', 'Seeks to the start of the focused segment.'],
        ],
      },
    },
    {
      title: 'Announcements',
      description:
        'Nothing is announced as playback moves, so a screen reader does not talk over the audio.',
    },
  ],
  api: {
    props: [
      {
        name: 'segments',
        type: 'TranscriptionSegment[]',
        typeLink: '#transcription-segment',
        required: true,
        description:
          'The transcript, in order, like the segments of the AI SDK transcribe. Segments with no text are skipped.',
      },
      {
        name: 'currentTime',
        type: 'number',
        description:
          'Playback position in seconds. A segment is playing from its startSecond until its endSecond; in a gap, none is.',
      },
      {
        name: 'defaultCurrentTime',
        type: 'number',
        default: `${transcriptionDefaults.defaultCurrentTime}`,
        description: 'Starting position when currentTime is not given. A seek moves it.',
      },
      {
        name: 'seekable',
        type: 'boolean',
        default: `${transcriptionDefaults.seekable}`,
        description:
          'Makes each segment a button that emits seek. Without it, segments are plain text.',
      },
      {
        name: 'ui',
        type: 'TranscriptionUi',
        typeLink: '#transcription-ui',
        description: 'HTML attributes for the root and each segment.',
      },
    ],
    emits: [
      {
        name: 'seek',
        type: '[seconds: number]',
        description: 'Emitted with the start of the segment picked by click, Enter or Space.',
      },
    ],
    slots: [
      {
        name: 'segment',
        type: 'TranscriptionSegmentContext',
        typeLink: '#transcription-segment-context',
        description: 'Content of each segment, in place of its text, like a timestamp before it.',
      },
    ],
    expose: [],
    types: [
      {
        name: 'TranscriptionSegment',
        type: 'interface',
        fields: [
          { name: 'text', type: 'string', description: 'What was said.' },
          {
            name: 'startSecond',
            type: 'number',
            description: 'Start, in seconds from the start of the audio.',
          },
          {
            name: 'endSecond',
            type: 'number',
            description: 'End, in seconds from the start of the audio.',
          },
        ],
      },
      {
        name: 'TranscriptionSegmentContext',
        type: segmentContext,
        typePre: true,
      },
      {
        name: 'TranscriptionSegmentState',
        type: transcriptionSegmentStates.map((value) => `'${value}'`).join(' | '),
      },
      {
        name: 'TranscriptionUi',
        type: 'interface',
        ui: [
          { name: 'root', type: '() => HTMLAttributes', kept: '—' },
          {
            name: 'segment',
            type: '(state: TranscriptionSegmentContext) => HTMLAttributes',
            typeLink: '#transcription-segment-context',
            kept: '—',
          },
        ],
      },
    ],
  },
}

export default transcription
