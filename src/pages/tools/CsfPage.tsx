import CsfInterpreter from '@/tools/CsfInterpreter'
import { ToolLayout } from './ToolLayout'

export default function CsfPage() {
  return (
    <ToolLayout
      id="csf"
      how={[
        'Enter the age first — normal CSF white cells and protein fall steeply over the first 2 months.',
        'Add glucose with a paired blood glucose; the ratio is more informative than the absolute value.',
        'Use a preset to see how each classic profile looks, then change one value at a time.',
        'The Bacterial Meningitis Score applies only to children 2 months and older without risk factors; it never replaces culture.',
      ]}
    >
      <CsfInterpreter />
    </ToolLayout>
  )
}
