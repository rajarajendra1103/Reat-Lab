import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, ChartColumn, Check, ClipboardList, MapPin, Radio, WifiOff, ShoppingBag } from 'lucide-react';
import type { SimulationMeta } from '@/types';
import { SimFrame } from './SimFrame';

const features = [
  { name: 'Interactive map', icon: MapPin, tool: 'React Leaflet',
    why: 'Let visitors zoom in and select store locations.', simpler: 'For one address, use a link to a map.' },
  { name: 'Sales charts', icon: ChartColumn, tool: 'Recharts',
    why: 'Compare sales across months with a bar chart.', simpler: 'For one total, show the number.' },
  { name: 'Multi-step form', icon: ClipboardList, tool: 'React Hook Form',
    why: 'Track answers and errors across many fields.', simpler: 'For a short contact form, use standard browser inputs.' },
  { name: 'Offline orders', icon: WifiOff, tool: 'IndexedDB',
    why: 'Save orders on this device with a built-in browser feature. Plan how to sync them later.', simpler: 'For a small preference, local storage may be enough.' },
  { name: 'Live updates', icon: Radio, tool: 'EventSource',
    why: 'Receive updates from a server that supports live events. This is built into the browser.', simpler: 'For occasional changes, add a refresh button.' },
  { name: 'Product catalog', icon: ShoppingBag, tool: 'TanStack Query',
    why: 'Reuse product data across screens and refresh old results.', simpler: 'For a fixed list, store the products in a local file.' },
];

export function LibraryPicker({ meta }: { meta: SimulationMeta }) {
  const [needs, setNeeds] = useState<string[]>([]);
  const chosen = features.filter(f => needs.includes(f.name));
  return (
    <SimFrame meta={meta} onReset={() => setNeeds([])}
      steps={['Start with a simple shop page. Pick the features it needs.', 'Remove a feature to see which tool you can leave out.']}
      expectedBehavior="Each tool has a clear job. Some features only need a browser API."
      incorrectBehavior="Adding several tools for the same job makes a project harder to maintain.">
      <fieldset>
        <legend className="mb-3 text-sm font-semibold">What does your shop need?</legend>
        <div className="grid grid-cols-2 gap-2 @xl:grid-cols-3">
          {features.map(({ name, icon: Icon }) => {
            const active = needs.includes(name);
            return (
              <button type="button" key={name} aria-pressed={active}
                onClick={() => setNeeds(old => active ? old.filter(item => item !== name) : [...old, name])}
                className="lab-choice relative flex-col text-center">
                <Icon size={20} aria-hidden="true"/>
                {name}
                {active && <Check size={14} className="absolute right-2 top-2"/>}
              </button>
            );
          })}
        </div>
      </fieldset>
      <div className="lab-output mt-4" role="status">
        {chosen.length === 0 && <div className="lab-reveal">
          <strong className="text-teal-200">A simple shop page</strong>
          <p>React and CSS can show an address and opening hours. Try adding an interactive map.</p>
        </div>}
        {chosen.map(({name, icon: Icon, tool, why, simpler}) => (
          <div key={name} className="lab-reveal flex gap-3 border-white/20 text-sm not-first:mt-3 not-first:border-t not-first:pt-3">
            <Icon className="mt-1 shrink-0 text-teal-200" size={18}/>
            <div>
              <strong className="text-teal-200">{name} → {tool}</strong>
              <p>{why}</p>
              <p className="mt-1 text-indigo-100">{simpler}</p>
            </div>
          </div>
        ))}
      </div>
      <Link to="/decisions" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-cyan-800 hover:underline dark:text-cyan-300">
        Explore more choices in the Decision Lab <ArrowUpRight size={16}/>
      </Link>
    </SimFrame>
  );
}
