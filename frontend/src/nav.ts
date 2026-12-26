export type NavItem = {
  to: string
  label: string
}

export type NavGroup = {
  id: string
  label: string
  items: NavItem[]
}

export const MAIN_NAV: NavItem[] = [
  { to: '/', label: 'Dashboard' },
  { to: '/descriptive', label: 'Descriptive Statistics' },
  { to: '/grouped-data', label: 'Grouped Data' },
  { to: '/probability', label: 'Probability' },
  { to: '/distributions', label: 'Distributions' },
  { to: '/hypothesis-testing', label: 'Hypothesis Testing' },
  { to: '/correlation-regression', label: 'Correlation and Regression' },
  { to: '/visualization', label: 'Data Visualization' },
  { to: '/datasets', label: 'My Datasets' },
  { to: '/history', label: 'Calculation History' },
  { to: '/settings', label: 'Settings' },
  { to: '/about', label: 'About' },
]

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'start',
    label: 'Start',
    items: MAIN_NAV.filter((item) => item.to === '/'),
  },
  {
    id: 'analysis',
    label: 'Analysis',
    items: MAIN_NAV.filter((item) =>
      [
        '/descriptive',
        '/grouped-data',
        '/probability',
        '/distributions',
        '/hypothesis-testing',
        '/correlation-regression',
        '/visualization',
      ].includes(item.to),
    ),
  },
  {
    id: 'library',
    label: 'Library',
    items: MAIN_NAV.filter((item) => ['/datasets', '/history'].includes(item.to)),
  },
  {
    id: 'app',
    label: 'App',
    items: MAIN_NAV.filter((item) => ['/settings', '/about'].includes(item.to)),
  },
]

export const MODULE_PAGES: Record<string, { title: string; summary: string }> = {
  descriptive: {
    title: 'Descriptive Statistics',
    summary:
      'Mean, median, mode, quartiles, variance, and related measures will run on the calculation engine in a later phase.',
  },
  'grouped-data': {
    title: 'Grouped Data',
    summary:
      'Class intervals, frequencies, midpoints, and grouped statistics will be added after the grouped-data convention is decided.',
  },
  probability: {
    title: 'Probability',
    summary: 'Probability tools will be added in a later phase. This page does not compute results.',
  },
  distributions: {
    title: 'Distributions',
    summary:
      'Binomial, Poisson, normal, and related distribution tools will be added in a later phase.',
  },
  'hypothesis-testing': {
    title: 'Hypothesis Testing',
    summary:
      'Confidence intervals, tests, p-values, and conclusions will be added in a later phase.',
  },
  'correlation-regression': {
    title: 'Correlation and Regression',
    summary: 'Correlation and regression tools will be added in a later phase.',
  },
  visualization: {
    title: 'Data Visualization',
    summary:
      'Charts will render values returned by the calculation engine. This page does not compute statistics.',
  },
}
