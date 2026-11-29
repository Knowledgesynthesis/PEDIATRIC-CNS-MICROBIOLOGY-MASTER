import CongenitalMapper from '@/tools/CongenitalMapper'
import { ToolLayout } from './ToolLayout'

export default function CongenitalMapperPage() {
  return (
    <ToolLayout
      id="congenital-mapper"
      how={[
        'Tick every finding you have — brain, eye, hearing, skin, blood and exposures.',
        'Read the “Look for” line: characteristic findings you have not yet examined for are the next questions to ask.',
        'Load the “Negative TORCH screen” example to see when a genetic interferonopathy should lead the list.',
        'Use the tests panel to request the right specimen in the right time window (CMV: before 21 days).',
      ]}
    >
      <CongenitalMapper />
    </ToolLayout>
  )
}
