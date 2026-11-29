import Atlas from '@/tools/Atlas'
import { ToolLayout } from './ToolLayout'

export default function AtlasPage() {
  return (
    <ToolLayout
      id="atlas"
      how={[
        'Browse the plates by group; open one to see it full width with the features to look for.',
        'Run a spot-diagnosis round: 10 unknown organisms, each under a stain that shows it.',
        'Before choosing, name the size (compare with a 7 µm red cell), the shape and the stain reaction.',
        'Missed slides are collected at the end with a link to compare all stains for that organism.',
      ]}
    >
      <Atlas />
    </ToolLayout>
  )
}
