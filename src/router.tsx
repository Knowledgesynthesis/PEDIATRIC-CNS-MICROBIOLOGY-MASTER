import type { ComponentType } from 'react'
import { createBrowserRouter, type RouteObject } from 'react-router'
import { AppShell } from '@/components/layout/AppShell'
import { RouteError } from '@/pages/RouteError'
import { modules, moduleLoaders } from '@/content/modules/meta'
import { questionLoaders } from '@/content/questions'

const page = (loader: () => Promise<{ default: ComponentType }>) => () => loader().then((m) => ({ Component: m.default }))

const moduleRoutes: RouteObject[] = modules.map((m) => ({
  path: m.path.slice(1),
  loader: async () => {
    const [content, questions] = await Promise.all([moduleLoaders[m.id](), questionLoaders[m.id]()])
    return { content: content.default, questions: questions.default }
  },
  lazy: page(() => import('@/pages/ModulePage')),
}))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    errorElement: <RouteError />,
    hydrateFallbackElement: <div />,
    children: [
      { index: true, lazy: page(() => import('@/pages/Home')) },
      ...moduleRoutes,
      { path: 'framework', lazy: page(() => import('@/pages/Framework')) },
      { path: 'cases', lazy: page(() => import('@/pages/CasesIndex')) },
      { path: 'cases/:caseId', lazy: page(() => import('@/pages/CaseView')) },
      { path: 'assessment', lazy: page(() => import('@/pages/Assessment')) },
      { path: 'flashcards', lazy: page(() => import('@/pages/Flashcards')) },
      { path: 'tools', lazy: page(() => import('@/pages/ToolsIndex')) },
      { path: 'tools/csf', lazy: page(() => import('@/pages/tools/CsfPage')) },
      { path: 'tools/stain-bench', lazy: page(() => import('@/pages/tools/StainBenchPage')) },
      { path: 'tools/atlas', lazy: page(() => import('@/pages/tools/AtlasPage')) },
      { path: 'tools/fungal-key', lazy: page(() => import('@/pages/tools/FungalKeyPage')) },
      { path: 'tools/congenital-mapper', lazy: page(() => import('@/pages/tools/CongenitalMapperPage')) },
      { path: 'tools/abscess-timeline', lazy: page(() => import('@/pages/tools/AbscessTimelinePage')) },
      { path: 'tools/pattern-navigator', lazy: page(() => import('@/pages/tools/PatternNavigatorPage')) },
      { path: 'glossary', lazy: page(() => import('@/pages/Glossary')) },
      { path: 'references', lazy: page(() => import('@/pages/References')) },
      { path: 'settings', lazy: page(() => import('@/pages/Settings')) },
      { path: '*', lazy: page(() => import('@/pages/NotFound')) },
    ],
  },
])
