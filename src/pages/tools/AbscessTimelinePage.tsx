import AbscessTimeline from '@/tools/AbscessTimeline'
import { ToolLayout } from './ToolLayout'

export default function AbscessTimelinePage() {
  return (
    <ToolLayout
      id="abscess-timeline"
      how={[
        'Press play, or drag the slider, and watch necrosis, granulation tissue and collagen appear in order.',
        'Note when ring enhancement first appears (cerebritis) versus when a true capsule forms — imaging rings precede capsules.',
        'Compare the medial (ventricular) and lateral walls: the thinner medial capsule explains intraventricular rupture.',
        'Ask what a biopsy would show at each stage, and whether aspiration or excision would yield the organism.',
      ]}
    >
      <AbscessTimeline />
    </ToolLayout>
  )
}
