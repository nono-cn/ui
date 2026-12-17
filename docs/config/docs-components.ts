import type { ComponentDocConfig } from '@docs/config/component-docs'
import accordion from '@docs/config/components/accordion'
import alert from '@docs/config/components/alert'
import alertDialog from '@docs/config/components/alert-dialog'
import aspectRatio from '@docs/config/components/aspect-ratio'
import attachment from '@docs/config/components/attachment'
import avatar from '@docs/config/components/avatar'
import avatarGroup from '@docs/config/components/avatar-group'
import badge from '@docs/config/components/badge'
import bubble from '@docs/config/components/bubble'
import button from '@docs/config/components/button'
import buttonGroup from '@docs/config/components/button-group'
import card from '@docs/config/components/card'
import checkbox from '@docs/config/components/checkbox'
import chip from '@docs/config/components/chip'
import dialog from '@docs/config/components/dialog'
import empty from '@docs/config/components/empty'
import fieldSet from '@docs/config/components/field-set'
import formField from '@docs/config/components/form-field'
import hoverCard from '@docs/config/components/hover-card'
import icon from '@docs/config/components/icon'
import iconTile from '@docs/config/components/icon-tile'
import input from '@docs/config/components/input'
import item from '@docs/config/components/item'
import kbd from '@docs/config/components/kbd'
import label from '@docs/config/components/label'
import link from '@docs/config/components/link'
import marker from '@docs/config/components/marker'
import marquee from '@docs/config/components/marquee'
import meterGroup from '@docs/config/components/meter-group'
import password from '@docs/config/components/password'
import popover from '@docs/config/components/popover'
import progress from '@docs/config/components/progress'
import progressCircular from '@docs/config/components/progress-circular'
import radioGroup from '@docs/config/components/radio-group'
import rating from '@docs/config/components/rating'
import segmentedControl from '@docs/config/components/segmented-control'
import separator from '@docs/config/components/separator'
import slider from '@docs/config/components/slider'
import status from '@docs/config/components/status'
import stepper from '@docs/config/components/stepper'
import switchDocs from '@docs/config/components/switch'
import tabs from '@docs/config/components/tabs'
import textarea from '@docs/config/components/textarea'
import time from '@docs/config/components/time'
import timeline from '@docs/config/components/timeline'
import toggle from '@docs/config/components/toggle'
import toggleGroup from '@docs/config/components/toggle-group'
import tooltip from '@docs/config/components/tooltip'
import transcription from '@docs/config/components/transcription'

export const docsComponents: ComponentDocConfig[] = [
  accordion,
  alert,
  alertDialog,
  aspectRatio,
  attachment,
  avatar,
  avatarGroup,
  badge,
  bubble,
  button,
  buttonGroup,
  card,
  checkbox,
  chip,
  dialog,
  empty,
  fieldSet,
  formField,
  hoverCard,
  icon,
  iconTile,
  input,
  item,
  kbd,
  label,
  link,
  marker,
  marquee,
  meterGroup,
  password,
  popover,
  progress,
  progressCircular,
  radioGroup,
  rating,
  segmentedControl,
  separator,
  slider,
  status,
  stepper,
  switchDocs,
  tabs,
  textarea,
  time,
  timeline,
  toggle,
  toggleGroup,
  tooltip,
  transcription,
].sort((a, b) => a.title.localeCompare(b.title))

export const docsComponentsBySlug = Object.fromEntries(
  docsComponents.map((component) => [component.slug, component]),
)
