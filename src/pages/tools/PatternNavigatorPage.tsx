import PatternNavigator from '@/tools/PatternNavigator'
import { ToolLayout } from './ToolLayout'

export default function PatternNavigatorPage() {
  return (
    <ToolLayout
      id="pattern-navigator"
      how={[
        'Describe the slide before naming a bug: the dominant inflammatory cell, then where it is.',
        'Add the host — the same granuloma means different things in a neonate, a transplant recipient and a traveler.',
        'Order the starting panel up front; it covers the organisms that fit the pattern.',
        'Read every pitfall line — most misdiagnoses come from a mimic in the same pattern.',
      ]}
    >
      <PatternNavigator />
    </ToolLayout>
  )
}
