import { useSearchParams } from 'react-router'
import StainBench from '@/tools/StainBench'
import { organismById } from '@/content/stains'
import { ToolLayout } from './ToolLayout'

export default function StainBenchPage() {
  const [params] = useSearchParams()
  const requested = params.get('o') ?? ''
  const initial = organismById[requested] ? requested : 'cryptococcus'
  return (
    <ToolLayout
      id="stain-bench"
      how={[
        'Pick an organism, then step through the stains: the badge says whether that stain shows it, shows it weakly, or misses it.',
        'Switch to “All stains” to see the whole panel at once — this is the comparison you make at the microscope.',
        'Ask of every stain: what does it bind, and what else binds it? The principle box answers both.',
        'Then test yourself in the atlas spot-diagnosis drill.',
      ]}
    >
      <StainBench key={initial} initial={initial} />
    </ToolLayout>
  )
}
