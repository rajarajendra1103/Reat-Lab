import { LessonLab } from './LessonLabs';
import { lessonLabs } from '@/data/lessonLabs';
import type { SimulationMeta } from '@/types';
import {
  ComponentTreeBuilderSim,
  ConditionalRenderingSim,
  EventPropagationSim,
  LifecycleSimulatorSim,
  ListKeysSimulatorSim,
  PropsDataFlowSim,
  RenderingTimelineSim,
  StatePlaygroundSim,
} from './FoundationsSims';
import {
  HookUseCallbackSim,
  HookUseContextSim,
  HookUseEffectSim,
  HookUseIdSim,
  HookUseImperativeHandleSim,
  HookUseLayoutEffectSim,
  HookUseMemoSim,
  HookUseReducerSim,
  HookUseRefSim,
  HookUseStateSim,
} from './HooksSimsBasic';
import {
  ApiUseSim,
  HookCustomHooksSim,
  HookUseActionStateSim,
  HookUseDebugValueSim,
  HookUseDeferredValueSim,
  HookUseFormStatusSim,
  HookUseInsertionEffectSim,
  HookUseOptimisticSim,
  HookUseSyncExternalStoreSim,
  HookUseTransitionSim,
} from './HooksSimsAdvanced';
import {
  AppApiLabSim,
  AppAuthConceptLabSim,
  AppFormLabSim,
  AppResponsiveLabSim,
  AppRoutingLabSim,
  AppStateManagementLabSim,
  AppStorageLabSim,
} from './AppDevSims';
import {
  PerfBundleVsSplittingSim,
  PerfClientVsServerSim,
  PerfCsrVsSsrSim,
  PerfEagerVsLazySim,
  PerfListVsVirtualizationSim,
  PerfMemoVsUnmemoSim,
  PerfOptimizedVsUnnecessarySim,
  PerfSsgVsIsrSim,
  PerfSsgVsSsrSim,
  PerfSsrVsHydrationSim,
  PerfSuspenseFallbackSim,
} from './PerformanceSims';

export function SimulationRenderer({ meta }: { meta: SimulationMeta }) {
  switch (meta.id) {
    // 8 Foundations
    case 'component-tree-builder':
      return <ComponentTreeBuilderSim meta={meta} />;
    case 'props-data-flow':
      return <PropsDataFlowSim meta={meta} />;
    case 'state-playground':
      return <StatePlaygroundSim meta={meta} />;
    case 'rendering-timeline':
      return <RenderingTimelineSim meta={meta} />;
    case 'lifecycle-simulator':
      return <LifecycleSimulatorSim meta={meta} />;
    case 'list-keys-simulator':
      return <ListKeysSimulatorSim meta={meta} />;
    case 'conditional-rendering':
      return <ConditionalRenderingSim meta={meta} />;
    case 'event-propagation':
      return <EventPropagationSim meta={meta} />;

    // 20 Hooks & React APIs
    case 'hook-usestate':
      return <HookUseStateSim meta={meta} />;
    case 'hook-useeffect':
      return <HookUseEffectSim meta={meta} />;
    case 'hook-useref':
      return <HookUseRefSim meta={meta} />;
    case 'hook-usecontext':
      return <HookUseContextSim meta={meta} />;
    case 'hook-usereducer':
      return <HookUseReducerSim meta={meta} />;
    case 'hook-usememo':
      return <HookUseMemoSim meta={meta} />;
    case 'hook-usecallback':
      return <HookUseCallbackSim meta={meta} />;
    case 'hook-useid':
      return <HookUseIdSim meta={meta} />;
    case 'hook-uselayouteffect':
      return <HookUseLayoutEffectSim meta={meta} />;
    case 'hook-useimperativehandle':
      return <HookUseImperativeHandleSim meta={meta} />;
    case 'hook-usetransition':
      return <HookUseTransitionSim meta={meta} />;
    case 'hook-usedeferredvalue':
      return <HookUseDeferredValueSim meta={meta} />;
    case 'hook-useactionstate':
      return <HookUseActionStateSim meta={meta} />;
    case 'hook-useoptimistic':
      return <HookUseOptimisticSim meta={meta} />;
    case 'hook-usesyncexternalstore':
      return <HookUseSyncExternalStoreSim meta={meta} />;
    case 'hook-useinsertioneffect':
      return <HookUseInsertionEffectSim meta={meta} />;
    case 'hook-usedebugvalue':
      return <HookUseDebugValueSim meta={meta} />;
    case 'hook-useformstatus':
      return <HookUseFormStatusSim meta={meta} />;
    case 'api-use':
      return <ApiUseSim meta={meta} />;
    case 'hook-custom-hooks':
      return <HookCustomHooksSim meta={meta} />;

    // 7 Application Dev
    case 'app-routing-lab':
      return <AppRoutingLabSim meta={meta} />;
    case 'app-form-lab':
      return <AppFormLabSim meta={meta} />;
    case 'app-api-lab':
      return <AppApiLabSim meta={meta} />;
    case 'app-state-management-lab':
      return <AppStateManagementLabSim meta={meta} />;
    case 'app-storage-lab':
      return <AppStorageLabSim meta={meta} />;
    case 'app-responsive-lab':
      return <AppResponsiveLabSim meta={meta} />;
    case 'app-auth-concept-lab':
      return <AppAuthConceptLabSim meta={meta} />;

    // 11 Rendering & Performance
    case 'perf-csr-vs-ssr':
      return <PerfCsrVsSsrSim meta={meta} />;
    case 'perf-ssg-vs-ssr':
      return <PerfSsgVsSsrSim meta={meta} />;
    case 'perf-ssg-vs-isr':
      return <PerfSsgVsIsrSim meta={meta} />;
    case 'perf-client-vs-server-components':
      return <PerfClientVsServerSim meta={meta} />;
    case 'perf-ssr-vs-hydration':
      return <PerfSsrVsHydrationSim meta={meta} />;
    case 'perf-eager-vs-lazy':
      return <PerfEagerVsLazySim meta={meta} />;
    case 'perf-memo-vs-unmemo':
      return <PerfMemoVsUnmemoSim meta={meta} />;
    case 'perf-list-vs-virtualization':
      return <PerfListVsVirtualizationSim meta={meta} />;
    case 'perf-bundle-vs-splitting':
      return <PerfBundleVsSplittingSim meta={meta} />;
    case 'perf-suspense-fallback':
      return <PerfSuspenseFallbackSim meta={meta} />;
    case 'perf-optimized-vs-unnecessary-renders':
      return <PerfOptimizedVsUnnecessarySim meta={meta} />;

    default:
      if (lessonLabs.some(lab => lab.id === meta.id)) return <LessonLab meta={meta} />;
      return (
        <div className="rounded-xl border border-rose-500/30 p-6 text-sm">
          Unknown simulator ID: <code>{meta.id}</code>
        </div>
      );
  }
}
