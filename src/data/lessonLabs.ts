import { ALL_LESSONS, getLessonRoutePath } from './lessons';
import type { SimulationMeta } from '@/types';

interface Experiment {
  title: string;
  task: string;
  inputs: [string, string];
  actions: [string, string];
  // Each row gives the outcome of both actions for one input.
  outcomes: [[string, string], [string, string]];
  takeaway: string;
  pitfall: string;
}

export const experiments: Record<string, Experiment> = {
  'folder-map': {
    title: 'Find a home for a file',
    task: 'Choose a component and place it in a feature or shared folder.',
    inputs: ['Cart summary', 'Button used everywhere'], actions: ['Cart feature', 'Shared UI'],
    outcomes: [
      ['features/cart/Summary.tsx keeps cart logic close to checkout.', 'shared/ui/Summary.tsx brings cart dependencies into the shared layer.'],
      ['features/cart/Button.tsx makes unrelated screens import the cart.', 'shared/ui/Button.tsx lets every feature reuse the same control.']
    ],
    takeaway: 'Group code by who uses it. Promote reusable pieces when the second feature needs them.',
    pitfall: 'A shared folder full of business rules makes features hard to separate.'
  },
  'delivery-stack': {
    title: 'Trace the first page load',
    task: 'Compare a client-rendered Vite SPA with a pre-rendered Next.js page.',
    inputs: ['JavaScript blocked', 'JavaScript enabled'], actions: ['Vite SPA', 'Next.js static page'],
    outcomes: [
      ['An HTML shell arrives. The app cannot mount.', 'The article is readable. Interactive controls stay inactive.'],
      ['The browser loads the bundle and React renders the article.', 'The article arrives in HTML. React hydrates interactive components.']
    ],
    takeaway: 'React describes the UI. Your build and rendering choices determine what arrives first.',
    pitfall: 'Vite can also support server rendering. This comparison uses a client-only setup.'
  },
  'test-coverage': {
    title: 'Which test catches the bug?',
    task: 'Plant a checkout defect and run a simulated test against it.',
    inputs: ['Wrong cart total', 'Broken pay link'], actions: ['Unit test total', 'Browser checkout test'],
    outcomes: [
      ['Failed. Two $5 items returned $5 instead of $10.', 'Failed. Checkout displays $5 where the test expects $10.'],
      ['Passed. The math works even though the link is broken.', 'Failed. The total is correct but clicking Pay never opens payment.']
    ],
    takeaway: 'A focused unit test isolates logic. A browser test can verify a complete journey.',
    pitfall: 'A passing calculation test says nothing about navigation. Add a component test for the displayed total too.'
  },
  'inspect-update': {
    title: 'Inspect a missing order',
    task: 'Switch the fault and inspect two views of the same order screen.',
    inputs: ['Request fails', 'Wrong filter'], actions: ['Network panel', 'React DevTools'],
    outcomes: [
      ['GET /orders returned HTTP 500. Inspect the response before changing the UI.', 'Orders has an empty list and an error flag. Inspect the failed request next.'],
      ['GET /orders returned HTTP 200 with three pending orders. Check the active filter.', 'Orders has three items. The paid filter hides all three. Switch to All.']
    ],
    takeaway: 'Follow the data from the response to component props and state.',
    pitfall: 'An empty list alone cannot tell you whether a request failed.'
  },
  'deep-link': {
    title: 'Try a deep link',
    task: 'Visit /orders in a static SPA and switch the host fallback rule.',
    inputs: ['Refresh /orders', 'Click in-app link'], actions: ['File lookup only', 'SPA fallback'],
    outcomes: [
      ['404. No orders file exists and React never starts.', '200. The host serves index.html and the router matches /orders.'],
      ['Orders opens. The running router handles this link locally.', 'Orders opens. No document request reaches the fallback.']
    ],
    takeaway: 'Test a direct visit to a nested route after deployment.',
    pitfall: 'Keep real assets and API paths out of the HTML fallback.'
  },
  'prompt-review': {
    title: 'Review a generated change',
    task: 'Compare saved example replies and choose how to verify them. No AI request is sent.',
    inputs: ['“Fix the cart”', '“Keep totals after sorting”'], actions: ['Check appearance', 'Test sorting'],
    outcomes: [
      ['Looks fine. The initial total is $15. Sorting remains untested.', 'Bug found. Sorting resets the total to $0 in this example.'],
      ['Looks fine. The initial total is $15. The requirement is still unverified.', 'Verified for this fixture. Both orders of the same items total $15.']
    ],
    takeaway: 'Specify an observable outcome and test it with the same data before and after the action.',
    pitfall: 'Precise prompts still need review. A screenshot cannot verify an interaction.'
  },
  'filter-architecture': {
    title: 'Share a storefront filter',
    task: 'Select Shoes, then see which parts of the shopping experience survive.',
    inputs: ['Share with a friend', 'Refresh this tab'], actions: ['Component state', 'URL query'],
    outcomes: [
      ['Your friend opens /shop and sees all products.', 'Your friend opens /shop?category=shoes and sees shoes.'],
      ['The component mounts again with All selected.', 'The router reads category=shoes and restores the selection.']
    ],
    takeaway: 'Use URL state for shareable filters and local state for temporary controls.',
    pitfall: 'Avoid putting private customer data in a shareable URL.'
  },
  'bug-triage': {
    title: 'Diagnose a broken list',
    task: 'Reproduce a symptom and test a repair against the same fixture.',
    inputs: ['List never loads', 'Notes swap after sort'], actions: ['Fix request URL', 'Use stable item IDs'],
    outcomes: [
      ['Fixed. The corrected endpoint returns two items instead of HTTP 404.', 'Still empty. Keys cannot repair a failed request.'],
      ['Still broken. Both items already loaded successfully.', 'Fixed. Notes stay attached to their items after sorting.']
    ],
    takeaway: 'Identify the failing layer and repeat the original steps after a repair.',
    pitfall: 'An HTTP error and a list identity bug need different evidence.'
  }
};

const live: Record<string, [string, string]> = {
  'library-fit': ['Choose tools for a shop', 'Select features to see which tools could help and when a simpler option works.'],
  'jsx-preview': ['JSX profile preview', 'Change the typed values that React turns into a profile card.'],
  'component-types': ['Function or class?', 'Switch between two real components with the same counter behavior.'],
  'keyed-state': ['Keep or reset a draft', 'Change recipients and see how a key affects local state.'],
  'portal-preview': ['Move a notification', 'Move a message outside its parent in the DOM and follow the click.'],
  'style-scope': ['Style two buttons', 'Compare a shared style with a scoped change and a utility class.'],
  'boundary-recovery': ['Recover a failed panel', 'Trigger a render error inside a real React error boundary.']
};

export const lessonLabs = ALL_LESSONS.flatMap<SimulationMeta>(lesson => {
  const id = lesson.simulatorId;
  const experiment = experiments[id];
  if (!experiment && !live[id]) return [];
  const [title, shortDescription] = experiment ? [experiment.title, experiment.task] : live[id];
  return [{
    id, title, shortDescription, moduleNumber: lesson.moduleNumber,
    category: lesson.moduleNumber <= 8 ? 'Foundations' : 'Application Dev',
    isConceptual: !!experiment,
    relatedConceptPaths: [{ title: lesson.title, path: getLessonRoutePath(lesson) }]
  }];
});
