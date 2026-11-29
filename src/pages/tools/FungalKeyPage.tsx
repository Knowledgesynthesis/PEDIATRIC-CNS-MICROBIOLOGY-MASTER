import FungalKey from '@/tools/FungalKey'
import { ToolLayout } from './ToolLayout'

export default function FungalKeyPage() {
  return (
    <ToolLayout
      id="fungal-key"
      how={[
        'Start from what you see on GMS or PAS, not from the organism you suspect.',
        'Each branch shows a thumbnail of the feature; the breadcrumb lets you step back and try the other path.',
        'Several leaves are not fungi — Nocardia, amebae, Leishmania and Toxoplasma are the classic look-alikes.',
        'Copy the suggested report wording: it describes the morphology and names the confirmatory test, which is how a fungal diagnosis should be signed out.',
      ]}
    >
      <FungalKey />
    </ToolLayout>
  )
}
