import { LibraryPicker } from './LibraryPicker';
import { Component, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Play } from 'lucide-react';
import { experiments } from '@/data/lessonLabs';
import type { SimulationMeta } from '@/types';
import { SimFrame } from './SimFrame';
import styles from './Preview.module.css';

type Props = { meta: SimulationMeta };

function Choices({ label, items, value, select }: {
  label: string; items: string[]; value: number; select: (index: number) => void;
}) {
  return <fieldset>
    <legend className="mb-2 text-sm font-semibold">{label}</legend>
    <div className="flex flex-wrap gap-2">
      {items.map((item, i) => <button type="button" key={item} aria-pressed={value === i}
        className="lab-choice" onClick={() => select(i)}>{item}</button>)}
    </div>
  </fieldset>;
}

function Experiment({ meta }: Props) {
  const scenario = experiments[meta.id];
  const [input, setInput] = useState(0);
  const [action, setAction] = useState(0);
  const [run, setRun] = useState(0);
  return <SimFrame meta={meta} onReset={() => { setInput(0); setAction(0); setRun(0); }}
    steps={['Select a situation and an approach.', 'Run the scenario, then change one choice and compare the result.']}
    expectedBehavior={scenario.takeaway} incorrectBehavior={scenario.pitfall}>
    <div className="space-y-4">
      <Choices label="1 · Situation" items={scenario.inputs} value={input} select={i => { setInput(i); setRun(0); }} />
      <Choices label="2 · Approach" items={scenario.actions} value={action} select={i => { setAction(i); setRun(0); }} />
      <button className="lab-action" onClick={() => setRun(n => n + 1)}><Play size={15}/>Run scenario</button>
      <div className="lab-output" role="status">
        <div key={run} className={run ? 'lab-reveal' : ''}>
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-teal-200">
            {scenario.inputs[input]} <ArrowRight size={16}/> {scenario.actions[action]}
          </div>
          <p className="mt-2">{run ? scenario.outcomes[input][action] : 'Run to see what happens.'}</p>
        </div>
      </div>
    </div>
  </SimFrame>;
}

function Profile() {
  const [name, setName] = useState('Maya');
  const [online, setOnline] = useState(true);
  return <>
    <label className="block text-sm font-semibold">Display name
      <input className="mt-2 block w-full rounded-lg border border-slate-400 p-2" value={name}
        maxLength={32} onChange={e => setName(e.target.value)} />
    </label>
    <label className="flex items-center gap-2"><input type="checkbox" checked={online}
      onChange={e => setOnline(e.target.checked)} />Online</label>
    <div className="lab-output flex items-center gap-4">
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-violet-400 text-xl font-bold text-slate-950">
        {Array.from(name.trim())[0] || '?'}</span>
      <div><strong>{name.trim() || 'Guest'}</strong>
        <p key={String(online)} className="lab-reveal">{online ? '🟢 Available' : '⚪ Offline'}</p>
      </div>
    </div>
  </>;
}

class ClassCounter extends Component {
  state = { count: 0 };
  render() {
    return <button className="lab-action" onClick={() => this.setState(({ count }: typeof this.state) => ({ count: count + 1 }))}>
      Class count · {this.state.count}</button>;
  }
}

function FunctionCounter() {
  const [count, setCount] = useState(0);
  return <button className="lab-action" onClick={() => setCount(n => n + 1)}>Function count · {count}</button>;
}

function ComponentTypes() {
  const [mode, setMode] = useState(0);
  return <>
    <Choices label="Component type" items={['Function', 'Class']} value={mode} select={setMode}/>
    <div className="lab-output space-y-3">
      {mode ? <ClassCounter/> : <FunctionCounter/>}
      <p>{mode ? 'This class updates its state with setState.' : 'This function stores its count with useState.'}</p>
    </div>
  </>;
}

function Draft({ recipient }: { recipient: string }) {
  const [draft, setDraft] = useState({ text: '', edits: 0 });
  return <label className="block text-sm">Message to {recipient}
    <input value={draft.text} placeholder="Try a short message" className="my-2 block w-full rounded-lg border p-2"
      onChange={e => setDraft({ text: e.target.value, edits: draft.edits + 1 })}/>
    Edits · {draft.edits}
  </label>;
}

function KeyedDraft() {
  const [contact, setContact] = useState(0);
  const [keyed, setKeyed] = useState(false);
  const recipient = ['Maya', 'Sam'][contact];
  return <>
    <label><input type="checkbox" checked={keyed} onChange={e => setKeyed(e.target.checked)}/> Key by recipient</label>
    <Choices label="Recipient" items={['Maya', 'Sam']} value={contact} select={setContact}/>
    <Draft key={keyed ? recipient : 'shared'} recipient={recipient}/>
    <p className="text-sm">Each edit replaces the draft object. {keyed ? 'Changing the recipient starts a fresh draft.' : 'Both contacts share one component identity.'}</p>
  </>;
}

function Portal() {
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  const [mode, setMode] = useState(0);
  const [clicks, setClicks] = useState(0);
  const message = <><span>New message</span><button className="lab-action">Open</button></>;
  return <>
    <Choices label="Message location" items={['Inside parent', 'Through portal']} value={mode} select={setMode}/>
    <div className="lab-output flex flex-wrap items-center gap-3" onClick={() => setClicks(n => n + 1)}>
      <strong>Parent clicks · {clicks}</strong>
      {mode && target ? createPortal(message, target) : message}
    </div>
    <div className="flex flex-wrap items-center gap-3 rounded-xl border-2 border-dashed border-violet-400 p-4">
      <strong>Portal target</strong><div className="flex flex-wrap items-center gap-3" ref={setTarget}/>
    </div>
  </>;
}

function Styling() {
  const [mode, setMode] = useState(0);
  const [accent, setAccent] = useState(false);
  return <>
    <Choices label="Apply the accent with" items={['Shared class', 'CSS Module', 'Tailwind']} value={mode} select={setMode}/>
    <button className="lab-action" onClick={() => setAccent(!accent)}>{accent ? 'Remove accent' : 'Apply accent'}</button>
    <div className="lab-output flex flex-wrap gap-3">
      {['Checkout', 'Profile'].map((name, i) => <span key={name} className={'rounded-lg px-4 py-2 font-bold transition-colors ' +
        (!accent || (mode && i) ? 'bg-slate-700' : ['lab-shared', styles.accent, 'bg-teal-300 text-slate-950'][mode])}>{name}</span>)}
    </div>
  </>;
}

function OrderPanel({ broken }: { broken: boolean }) {
  if (broken) throw new Error('Missing order data');
  return <strong>Order #24 · Ready</strong>;
}

class PanelBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed ? <p role="alert" className="text-rose-200">Order unavailable. Missing order data.</p> : this.props.children;
  }
}

function Recovery() {
  const [broken, setBroken] = useState(false);
  const [likes, setLikes] = useState(0);
  return <>
    <button className="lab-action" onClick={() => setBroken(!broken)}>{broken ? 'Restore data and retry' : 'Break order panel'}</button>
    <div className="lab-output"><PanelBoundary key={String(broken)}><OrderPanel broken={broken}/></PanelBoundary></div>
    <button className="lab-choice" onClick={() => setLikes(n => n + 1)}>Sibling likes · {likes}</button>
  </>;
}

const demos: Record<string, [() => ReactNode, string, string, string]> = {
  'jsx-preview': [Profile, 'Edit the name and toggle availability.', 'JSX expressions render a string and a status chosen by a boolean. TSX checks types during development.', 'Quoted text stays literal. Use an expression for a changing value.'],
  'component-types': [ComponentTypes, 'Increment the count and switch types.', 'Both counters update. Switching component types resets the count.', 'Hooks belong in function components and custom Hooks, not class methods.'],
  'keyed-state': [KeyedDraft, 'Type a draft and switch contacts. Repeat with keys enabled.', 'A different key remounts the editor and clears its state.', 'Reusing one identity can send a draft to the wrong person.'],
  'portal-preview': [Portal, 'Press Open in both locations and watch the parent count.', 'A Fragment groups the label and button without a wrapper. The portal changes their DOM location while clicks still bubble through the React tree.', 'Moving DOM nodes through a portal does not isolate React events.'],
  'style-scope': [Styling, 'Apply the accent, then switch styling methods.', 'Both samples use the shared class. Only Checkout receives the module class or utility here.', 'CSS Modules scope class names. Reusing the same module class still styles both elements.'],
  'boundary-recovery': [Recovery, 'Break the panel, like its sibling, then restore the data.', 'The boundary catches the render error. Remounting the repaired panel preserves the sibling.', 'Retrying with the same invalid data would trigger the error again.']
};

export function LessonLab({ meta }: Props) {
  const [revision, setRevision] = useState(0);
  if (meta.id === "library-fit") return <LibraryPicker meta={meta}/>;
  if (experiments[meta.id]) return <Experiment meta={meta}/>;
  const [Demo, step, expected, mistake] = demos[meta.id];
  return <SimFrame meta={meta} steps={[step]} expectedBehavior={expected} incorrectBehavior={mistake}
    onReset={() => setRevision(n => n + 1)}>
    <div key={revision} className="lab-reveal space-y-4"><Demo/></div>
  </SimFrame>;
}
