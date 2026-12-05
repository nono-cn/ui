import {
  uiInfo,
  withSource,
  type ComponentDocConfig,
  type ExampleProps,
} from '@docs/config/component-docs'
import landscapeImage from '@docs/assets/landscape.svg'
import {
  Attachment,
  attachmentDefaults,
  attachmentOrientations,
  attachmentSizes,
  attachmentStatuses,
  attachmentVariantNames,
  Button,
  iconNames,
  Progress,
} from '@nono/ui'

const booleans = ['false', 'true']

const label = 'report.pdf'
const description = 'PDF · 1.8 MB'

const image: ExampleProps = {
  label: 'landscape.svg',
  description: 'SVG · 1.3 KB',
  image: withSource('landscapeImage', landscapeImage),
}

const attachment: ComponentDocConfig = {
  slug: 'attachment',
  title: 'Attachment',
  description:
    'A file in a message or a composer: image or icon, label, description, upload status and a close button.',
  component: Attachment,
  usage: [
    {
      title: 'Basic usage',
      description: 'Pass a label and a description, such as the file name and its size.',
      props: () => ({ label, description }),
    },
  ],
  examples: [
    {
      title: 'Icon',
      description: 'Pick the icon of the media box. The media slot replaces it with anything else.',
      controls: [
        {
          key: 'icon',
          label: 'Icon',
          type: 'select',
          options: iconNames,
          default: attachmentDefaults.icon,
        },
      ],
      props: (state) => ({ label, description, icon: state.icon! }),
    },
    {
      title: 'Image',
      description:
        'Pass an image URL to show it in the media box instead of the icon. To preview a File, create the URL with URL.createObjectURL and revoke it when the file goes away.',
      props: () => image,
    },
    {
      title: 'Variant',
      description:
        'Card shows the media box, the label and the description in a bordered box. Thumbnail shows only the media box, keeps the label and description for screen readers and floats the close button over its corner, visible on hover or focus.',
      controls: [
        {
          key: 'variant',
          label: 'Variant',
          type: 'select',
          options: attachmentVariantNames,
          default: attachmentDefaults.variant,
        },
      ],
      props: (state) => ({ ...image, variant: state.variant!, closable: true }),
    },
    {
      title: 'Size',
      description: 'Scale the padding, the media box and the text together.',
      controls: [
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: attachmentSizes,
          default: attachmentDefaults.size,
        },
      ],
      props: (state) => ({ label, description, size: state.size!, closable: true }),
    },
    {
      title: 'Orientation',
      description:
        'Only for card. Vertical stacks a square media box over the label; the close button floats over it.',
      controls: [
        {
          key: 'orientation',
          label: 'Orientation',
          type: 'select',
          options: attachmentOrientations,
          default: 'vertical',
        },
        {
          key: 'size',
          label: 'Size',
          type: 'select',
          options: attachmentSizes,
          default: attachmentDefaults.size,
        },
      ],
      props: (state) => ({
        ...image,
        orientation: state.orientation!,
        size: state.size!,
        closable: true,
      }),
    },
    {
      title: 'Status',
      description:
        'Uploading shows the loading icon and makes the label shimmer. Error swaps in errorIcon and colors the card; put the reason in description.',
      controls: [
        {
          key: 'status',
          label: 'Status',
          type: 'select',
          options: attachmentStatuses,
          default: 'uploading',
        },
      ],
      props: (state) => ({
        label: 'photos.zip',
        description: state.status === 'error' ? 'The file is over 25 MB' : 'ZIP · 50 MB',
        status: state.status!,
        closable: true,
      }),
    },
    {
      title: 'Content',
      description:
        'Put anything under the description with the content slot, such as a progress bar while uploading.',
      props: () => ({ label: 'photos.zip', description: 'ZIP · 50 MB', status: 'uploading' }),
      slot: {
        slot: 'content',
        name: 'Progress',
        component: Progress,
        props: { value: 60, size: 'xs', class: 'mt-1', 'aria-label': 'photos.zip' },
      },
    },
    {
      title: 'Closable',
      description:
        'Show a close button that emits close. The component does not hide itself: drop the file from your list in the handler. The close slot replaces the button and receives close.',
      controls: [
        {
          key: 'closable',
          label: 'Closable',
          type: 'select',
          options: booleans,
          default: 'true',
        },
      ],
      props: (state) => ({ label, description, closable: state.closable === 'true' }),
      handlers: [
        {
          event: 'close',
          name: 'close',
          source: "const close = () => console.log('Closed')",
          handler: () => console.log('Closed'),
        },
      ],
    },
    {
      title: 'Actions',
      description:
        'Put extra controls in the actions slot, such as a download button. They sit before the close button.',
      props: () => ({ label, description }),
      slot: {
        slot: 'actions',
        name: 'Button',
        component: Button,
        props: {
          label: 'Download',
          size: 'xs',
          variant: 'outline',
          color: 'neutral',
          type: 'button',
        },
      },
    },
  ],
  accessibility: [
    {
      title: 'Roles and attributes',
      description:
        'Attachment renders a div with no role; the label and description are read as text. Attributes passed to Attachment reach the root and override it, except aria-busy, which follows status.',
      table: {
        columns: ['Attribute', 'Element', 'Value'],
        rows: [
          ['aria-busy="true"', 'Root', 'Set while uploading.'],
          ['data-status', 'Root', 'The status: idle, uploading or error.'],
          [
            'alt=""',
            'Image',
            'The image is decorative because the label is shown next to it; give it alt text through ui.image when it adds information.',
          ],
          [
            'aria-hidden="true"',
            'Icon, loading icon, error icon',
            'Decorative unless given an aria-label through ui, so say the status in the description when it matters.',
          ],
          [
            'aria-label',
            'Close button',
            '"Remove" in the locale from provideLocale. With a label, aria-labelledby points to the button and the label, so it reads "Remove" followed by the label, from the prop or the slot. Left out when closeButton has a label.',
          ],
        ],
      },
    },
    {
      title: 'Keyboard',
      description: 'Only the close button and controls in the actions slot take focus.',
      table: {
        columns: ['Key', 'Action'],
        rows: [
          ['Tab', 'Moves focus to the actions and the close button.'],
          ['Space, Enter', 'Emits close from the close button.'],
        ],
      },
    },
    {
      title: 'Status',
      description:
        'Do not rely on the spinner or the error color alone: put the reason of a failed upload in the description, and announce upload changes from your own live region when they matter.',
    },
  ],
  api: {
    props: [
      {
        name: 'label',
        type: 'string',
        description:
          'Main text, such as the file name, shown truncated; the label slot replaces it.',
      },
      {
        name: 'description',
        type: 'string',
        description: 'Text under the label, such as the size; the description slot replaces it.',
      },
      {
        name: 'image',
        type: 'string',
        description:
          'URL of an image shown in the media box instead of the icon; the media slot replaces it.',
      },
      {
        name: 'icon',
        type: 'IconName',
        default: `'${attachmentDefaults.icon}'`,
        description: 'Icon of the media box when there is no image; the media slot replaces it.',
      },
      {
        name: 'status',
        type: 'AttachmentStatus',
        typeLink: '#attachment-status',
        default: `'${attachmentDefaults.status}'`,
        description:
          'Upload state. Uploading shows loadingIcon, makes the label shimmer and sets aria-busy; error shows errorIcon and colors the card and description. The root reflects it in data-status.',
      },
      {
        name: 'variant',
        type: 'AttachmentVariant',
        typeLink: '#attachment-variant',
        default: `'${attachmentDefaults.variant}'`,
        description:
          'Card shows the media box and the text in a bordered box; thumbnail shows only the media box, with the text for screen readers.',
      },
      {
        name: 'size',
        type: 'AttachmentSize',
        typeLink: '#attachment-size',
        default: `'${attachmentDefaults.size}'`,
        description: 'Padding, media box and text size.',
      },
      {
        name: 'orientation',
        type: 'AttachmentOrientation',
        typeLink: '#attachment-orientation',
        default: `'${attachmentDefaults.orientation}'`,
        description: 'A row, or a square media box over the label. Only for card.',
      },
      {
        name: 'closable',
        type: 'boolean',
        default: String(attachmentDefaults.closable),
        description: 'Shows the close button, which emits close.',
      },
      {
        name: 'closeButton',
        type: 'AttachmentCloseButtonProps',
        typeLink: '#attachment-close-button-props',
        description:
          'Props of the close Button, over the defaults (xs, or sm on lg and xl in card, full radius, plain, neutral, x icon, type="button"). onClick is left out: the button always emits close.',
      },
      {
        name: 'loadingIcon',
        type: 'IconName',
        default: `'${attachmentDefaults.loadingIcon}'`,
        description: 'Spinning icon shown while uploading.',
      },
      {
        name: 'errorIcon',
        type: 'IconName',
        default: `'${attachmentDefaults.errorIcon}'`,
        description: 'Icon shown when the upload failed.',
      },
      {
        name: 'ui',
        type: 'AttachmentUi',
        typeLink: '#attachment-ui',
        description: 'HTML attributes for the root and each inner node.',
      },
    ],
    emits: [
      {
        name: 'close',
        type: '[]',
        description:
          'Emitted when the attachment is closed with the button, the close slot or the exposed close.',
      },
    ],
    slots: [
      {
        name: 'media',
        type: '-',
        description:
          'Content of the media box; replaces the image and the icon. The status still shows over it.',
      },
      {
        name: 'status',
        type: `{
  status: ${attachmentStatuses
    .filter((status) => status !== 'idle')
    .map((status) => `'${status}'`)
    .join(' | ')}
}`,
        typePre: true,
        description:
          'Content over the media box while uploading or on error; replaces loadingIcon and errorIcon.',
      },
      { name: 'label', type: '-', description: 'Label content; replaces the label text.' },
      {
        name: 'description',
        type: '-',
        description: 'Description content; replaces the description text.',
      },
      {
        name: 'content',
        type: '-',
        description: 'Anything under the description, such as a progress bar.',
      },
      {
        name: 'actions',
        type: '-',
        description: 'Controls before the close button, such as a download link.',
      },
      {
        name: 'close',
        type: `{
  close: () => void
}`,
        typePre: true,
        description:
          'Close control; replaces the close button. Its first element takes the close part: it closes on press and is named after the label. Also receives close, which emits close.',
      },
    ],
    expose: [
      {
        name: 'close',
        type: '() => boolean',
        description: 'Emits close when the attachment is closable. Returns false when it is not.',
      },
    ],
    types: [
      {
        name: 'AttachmentStatus',
        type: attachmentStatuses.map((status) => `'${status}'`).join(' | '),
        description: 'Upload state of the file.',
      },
      {
        name: 'AttachmentVariant',
        type: attachmentVariantNames.map((variant) => `'${variant}'`).join(' | '),
        description: 'A bordered card, or a thumbnail that shows only the media box.',
      },
      {
        name: 'AttachmentSize',
        type: attachmentSizes.map((size) => `'${size}'`).join(' | '),
        description: 'Padding, media box and text size.',
      },
      {
        name: 'AttachmentOrientation',
        type: attachmentOrientations.map((orientation) => `'${orientation}'`).join(' | '),
        description: 'A row, or a square media box over the label. Only for card.',
      },
      {
        name: 'AttachmentUi',
        type: `{
  root?: () => HTMLAttributes
  media?: () => HTMLAttributes
  image?: () => HTMLAttributes
  icon?: () => HTMLAttributes
  status?: () => HTMLAttributes
  loadingIcon?: () => HTMLAttributes
  errorIcon?: () => HTMLAttributes
  body?: () => HTMLAttributes
  label?: () => HTMLAttributes
  description?: () => HTMLAttributes
  actions?: () => HTMLAttributes
}`,
        typePre: true,
        description:
          'HTML attributes for each node. root, media, status, body and actions are div, image is img, label and description are span, and icon, loadingIcon and errorIcon are svg.',
        info: uiInfo,
        kept: [
          { node: 'root', attrs: 'aria-busy, data-status' },
          { node: 'media', attrs: '—' },
          { node: 'image', attrs: 'src' },
          { node: 'icon', attrs: '—' },
          { node: 'status', attrs: '—' },
          { node: 'loadingIcon', attrs: '—' },
          { node: 'errorIcon', attrs: '—' },
          { node: 'body', attrs: '—' },
          { node: 'label', attrs: 'id' },
          { node: 'description', attrs: '—' },
          { node: 'actions', attrs: '—' },
        ],
      },
      {
        name: 'AttachmentCloseButtonProps',
        type: "Omit<ButtonProps, 'onClick'>",
        typeLink: '/components/button#props',
        description: 'Button props without onClick: the close button always emits close.',
      },
    ],
  },
}

export default attachment
