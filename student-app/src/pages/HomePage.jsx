import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Clock,
  Layers,
  MapPin,
  Monitor,
  Plus,
  Search,
  User,
  Wrench,
  Zap,
} from 'lucide-react';
import Button from '../components/Button';

const WORKFLOW_STEPS = [
  {
    step: '01',
    icon: Camera,
    title: 'Capture live evidence',
    description:
      'Capture a live photo of the faulty device so technicians know its condition before arriving.',
  },
  {
    step: '02',
    icon: MapPin,
    title: 'Select room & asset tag',
    description:
      'Choose your department, building, and room. Include the asset sticker number or mark it missing.',
  },
  {
    step: '03',
    icon: Layers,
    title: 'Merge duplicate reports',
    description:
      'Repeated reports on the same tagged unit merge automatically to raise priority without ticket clutter.',
  },
];

const ROUTING_LANES = [
  {
    icon: Monitor,
    label: 'IT & lab systems',
    meta: 'Computers · Projectors',
    delayClass: 'diagram-trace-delay-1',
  },
  {
    icon: Zap,
    label: 'Electrical & HVAC',
    meta: 'AC units · Power · Fans',
    delayClass: 'diagram-trace-delay-2',
  },
  {
    icon: Wrench,
    label: 'Room fixtures',
    meta: 'Audio · Lighting · Benches',
    delayClass: 'diagram-trace-delay-3',
  },
];

function HeroRoutingDiagram() {
  return (
    <div className="bg-surface-container-lowest rounded-2xl border border-on-background/10 shadow-card p-6 sm:p-7">
      {/* Diagram Header */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-on-background/10">
        <span className="text-xs font-headline font-semibold text-on-background">
          Fault intake &amp; routing
        </span>
        <span className="font-mono text-xs text-on-surface-muted tabular-nums">
          Zero-login workflow
        </span>
      </div>

      {/* Desktop / Tablet Node & Elbow Branch Diagram */}
      <div className="py-6 hidden md:grid md:grid-cols-[104px_24px_98px_36px_1fr] xl:grid-cols-[118px_28px_108px_44px_1fr] items-center">
        {/* Input Node */}
        <div className="rounded-xl border border-on-background/10 bg-surface-container-low p-3 text-left">
          <div className="w-8 h-8 rounded-lg bg-surface-container-lowest border border-on-background/10 flex items-center justify-center text-on-background mb-2">
            <Camera className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div className="text-xs font-headline font-semibold text-on-background leading-tight">
            Student photo
          </div>
          <div className="text-[11px] text-on-surface-muted mt-0.5 leading-tight">
            Room &amp; tag
          </div>
        </div>

        {/* Connector 1 -> Core */}
        <svg viewBox="0 0 32 24" className="w-full h-6 overflow-visible" preserveAspectRatio="none" aria-hidden="true">
          <line x1="0" y1="12" x2="32" y2="12" stroke="rgba(20,25,26,0.14)" strokeWidth="1.5" />
          <line
            x1="0"
            y1="12"
            x2="32"
            y2="12"
            stroke="#004349"
            strokeWidth="2"
            strokeLinecap="round"
            className="diagram-trace"
          />
        </svg>

        {/* Core Triage Processor */}
        <div className="rounded-xl bg-primary text-on-primary p-3 text-center shadow-subtle">
          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center mx-auto mb-2">
            <Layers className="w-4 h-4 text-white" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div className="text-xs font-headline font-semibold leading-tight">
            CampusPlus
          </div>
          <div className="font-mono text-[11px] text-white/75 mt-0.5 leading-tight">
            Auto-dedupe
          </div>
        </div>

        {/* Connector Core -> 3 Parallel Lanes (height 192px matches 3x56px rows + 2x12px gaps) */}
        <svg viewBox="0 0 48 192" className="w-full h-[192px] overflow-visible" preserveAspectRatio="none" aria-hidden="true">
          {/* Top branch */}
          <path
            d="M 0 96 H 18 Q 24 96 24 90 V 34 Q 24 28 30 28 H 48"
            fill="none"
            stroke="rgba(20,25,26,0.14)"
            strokeWidth="1.5"
          />
          <path
            d="M 0 96 H 18 Q 24 96 24 90 V 34 Q 24 28 30 28 H 48"
            fill="none"
            stroke="#004349"
            strokeWidth="2"
            strokeLinecap="round"
            className="diagram-trace diagram-trace-delay-1"
          />

          {/* Middle branch */}
          <line x1="0" y1="96" x2="48" y2="96" stroke="rgba(20,25,26,0.14)" strokeWidth="1.5" />
          <line
            x1="0"
            y1="96"
            x2="48"
            y2="96"
            stroke="#004349"
            strokeWidth="2"
            strokeLinecap="round"
            className="diagram-trace diagram-trace-delay-2"
          />

          {/* Bottom branch */}
          <path
            d="M 0 96 H 18 Q 24 96 24 102 V 158 Q 24 164 30 164 H 48"
            fill="none"
            stroke="rgba(20,25,26,0.14)"
            strokeWidth="1.5"
          />
          <path
            d="M 0 96 H 18 Q 24 96 24 102 V 158 Q 24 164 30 164 H 48"
            fill="none"
            stroke="#004349"
            strokeWidth="2"
            strokeLinecap="round"
            className="diagram-trace diagram-trace-delay-3"
          />
        </svg>

        {/* 3 Parallel Lanes */}
        <div className="flex flex-col gap-3">
          {ROUTING_LANES.map((lane) => {
            const Icon = lane.icon;
            return (
              <div
                key={lane.label}
                className="h-[56px] rounded-xl border border-on-background/10 bg-surface-container-low px-3 flex items-center gap-2.5"
              >
                <div className="w-7 h-7 rounded-md bg-surface-container-lowest border border-on-background/10 flex items-center justify-center text-primary shrink-0">
                  <Icon className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-headline font-semibold text-on-background truncate leading-tight">
                    {lane.label}
                  </div>
                  <div className="text-[11px] text-on-surface-muted truncate mt-0.5 leading-tight">
                    {lane.meta}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Compact Mobile Flow (<768px) */}
      <div className="py-5 flex flex-col gap-2.5 md:hidden">
        <div className="rounded-xl border border-on-background/10 bg-surface-container-low p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-surface-container-lowest border border-on-background/10 flex items-center justify-center text-on-background shrink-0">
            <Camera className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div>
            <div className="text-xs font-headline font-semibold text-on-background">Student photo</div>
            <div className="text-[11px] text-on-surface-muted">Room &amp; asset tag</div>
          </div>
        </div>

        <div className="h-3 w-px bg-on-background/20 ml-7" aria-hidden="true" />

        <div className="rounded-xl bg-primary text-on-primary p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
            <Layers className="w-4 h-4 text-white" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div>
            <div className="text-xs font-headline font-semibold">CampusPlus triage</div>
            <div className="font-mono text-[11px] text-white/75">Auto-deduplicates matching faults</div>
          </div>
        </div>

        <div className="h-3 w-px bg-on-background/20 ml-7" aria-hidden="true" />

        <div className="grid grid-cols-1 gap-2">
          {ROUTING_LANES.map((lane) => {
            const Icon = lane.icon;
            return (
              <div
                key={lane.label}
                className="rounded-xl border border-on-background/10 bg-surface-container-low p-2.5 flex items-center gap-2.5"
              >
                <div className="w-7 h-7 rounded-md bg-surface-container-lowest border border-on-background/10 flex items-center justify-center text-primary shrink-0">
                  <Icon className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-headline font-semibold text-on-background leading-tight">
                    {lane.label}
                  </div>
                  <div className="text-[11px] text-on-surface-muted leading-tight">{lane.meta}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Summary Meta */}
      <div className="pt-4 border-t border-on-background/10 grid grid-cols-3 gap-3 text-left">
        <div>
          <div className="text-[11px] text-on-surface-muted">Intake</div>
          <div className="text-xs font-headline font-semibold text-on-background mt-0.5">Live camera</div>
        </div>
        <div>
          <div className="text-[11px] text-on-surface-muted">Deduplication</div>
          <div className="text-xs font-headline font-semibold text-on-background mt-0.5">By room &amp; tag</div>
        </div>
        <div>
          <div className="text-[11px] text-on-surface-muted">Tracking</div>
          <div className="text-xs font-headline font-semibold text-primary mt-0.5">Instant UUID</div>
        </div>
      </div>
    </div>
  );
}

function RepairLifecycleDiagram() {
  return (
    <div className="bg-surface-container-lowest rounded-2xl border border-on-background/10 shadow-card p-6 sm:p-7">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-on-background/10">
        <span className="text-xs font-headline font-semibold text-on-background">
          Maintenance lifecycle
        </span>
        <span className="font-mono text-xs text-on-surface-muted tabular-nums">
          Shared room triage
        </span>
      </div>

      {/* Fan-in: Multiple reports -> Unified ticket -> 3-stage resolution */}
      <div className="py-5">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-on-background/10 bg-surface-container-low p-3 flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-surface-container-lowest border border-on-background/10 flex items-center justify-center text-on-background shrink-0">
              <User className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-headline font-semibold text-on-background truncate leading-tight">
                Student report #1
              </div>
              <div className="text-[11px] text-on-surface-muted truncate mt-0.5 leading-tight">
                Photo + asset tag
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-on-background/10 bg-surface-container-low p-3 flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-surface-container-lowest border border-on-background/10 flex items-center justify-center text-on-background shrink-0">
              <User className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-headline font-semibold text-on-background truncate leading-tight">
                Student report #2
              </div>
              <div className="text-[11px] text-on-surface-muted truncate mt-0.5 leading-tight">
                Same unit matched
              </div>
            </div>
          </div>
        </div>

        {/* Converging Elbow Connectors */}
        <svg viewBox="0 0 240 28" className="w-full h-7 overflow-visible" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M 60 0 V 10 Q 60 14 66 14 H 114 Q 120 14 120 18 V 28"
            fill="none"
            stroke="rgba(20,25,26,0.14)"
            strokeWidth="1.5"
          />
          <path
            d="M 60 0 V 10 Q 60 14 66 14 H 114 Q 120 14 120 18 V 28"
            fill="none"
            stroke="#004349"
            strokeWidth="2"
            strokeLinecap="round"
            className="diagram-trace"
          />

          <path
            d="M 180 0 V 10 Q 180 14 174 14 H 126 Q 120 14 120 18 V 28"
            fill="none"
            stroke="rgba(20,25,26,0.14)"
            strokeWidth="1.5"
          />
          <path
            d="M 180 0 V 10 Q 180 14 174 14 H 126 Q 120 14 120 18 V 28"
            fill="none"
            stroke="#004349"
            strokeWidth="2"
            strokeLinecap="round"
            className="diagram-trace diagram-trace-delay-1"
          />
        </svg>

        {/* Merged Master Work Order */}
        <div className="rounded-xl bg-primary text-on-primary px-4 py-3 flex items-center justify-between gap-3 shadow-subtle">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-md bg-white/10 flex items-center justify-center shrink-0">
              <Layers className="w-3.5 h-3.5 text-white" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <span className="text-xs font-headline font-semibold truncate">
              Unified work order
            </span>
          </div>
          <span className="font-mono text-[11px] text-white/80 tabular-nums shrink-0">
            Priority ×2
          </span>
        </div>

        {/* Vertical Stem */}
        <svg viewBox="0 0 24 20" className="w-6 h-5 mx-auto overflow-visible" aria-hidden="true">
          <line x1="12" y1="0" x2="12" y2="20" stroke="rgba(20,25,26,0.14)" strokeWidth="1.5" />
          <line
            x1="12"
            y1="0"
            x2="12"
            y2="20"
            stroke="#004349"
            strokeWidth="2"
            strokeLinecap="round"
            className="diagram-trace diagram-trace-delay-2"
          />
        </svg>

        {/* 3-Stage Status Timeline */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-xl border border-on-background/10 bg-surface-container-low p-2.5 text-left">
            <Clock className="w-3.5 h-3.5 text-primary mb-1.5" strokeWidth={1.75} aria-hidden="true" />
            <div className="text-xs font-headline font-semibold text-on-background leading-tight">
              Logged
            </div>
            <div className="text-[11px] text-on-surface-muted mt-0.5 leading-tight">
              Ticket ID
            </div>
          </div>

          <div className="rounded-xl border border-on-background/10 bg-surface-container-low p-2.5 text-left">
            <Wrench className="w-3.5 h-3.5 text-amber-600 mb-1.5" strokeWidth={1.75} aria-hidden="true" />
            <div className="text-xs font-headline font-semibold text-on-background leading-tight">
              Assigned
            </div>
            <div className="text-[11px] text-on-surface-muted mt-0.5 leading-tight">
              Tech active
            </div>
          </div>

          <div className="rounded-xl border border-on-background/10 bg-surface-container-low p-2.5 text-left">
            <CheckCircle2 className="w-3.5 h-3.5 text-status-resolved mb-1.5" strokeWidth={1.75} aria-hidden="true" />
            <div className="text-xs font-headline font-semibold text-on-background leading-tight">
              Resolved
            </div>
            <div className="text-[11px] text-on-surface-muted mt-0.5 leading-tight">
              Audit saved
            </div>
          </div>
        </div>
      </div>

      {/* Footer Meta */}
      <div className="pt-4 border-t border-on-background/10 grid grid-cols-3 gap-3 text-left">
        <div>
          <div className="text-[11px] text-on-surface-muted">Merging</div>
          <div className="text-xs font-headline font-semibold text-on-background mt-0.5">Automatic</div>
        </div>
        <div>
          <div className="text-[11px] text-on-surface-muted">Audit trail</div>
          <div className="text-xs font-headline font-semibold text-on-background mt-0.5">Timestamped</div>
        </div>
        <div>
          <div className="text-[11px] text-on-surface-muted">Access</div>
          <div className="text-xs font-headline font-semibold text-primary mt-0.5">Public lookup</div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="flex flex-col flex-grow">
      {/* Hero Section — Asymmetric Split with Routing Diagram */}
      <section className="w-full bg-surface-container-lowest border-b border-on-background/10 py-14 md:py-20 px-gutter">
        <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-start animate-fadeIn">
            <span className="text-xs font-headline font-medium text-primary mb-3">
              Campus facilities &amp; lab maintenance
            </span>

            <h1 className="text-headline-xl-mobile sm:text-headline-xl font-headline font-semibold text-on-background mb-5 max-w-2xl">
              Report broken lab and classroom equipment
            </h1>

            <p className="text-base sm:text-lg font-sans text-on-surface-variant mb-8 max-w-xl leading-relaxed">
              Report malfunctioning computers, projectors, ACs, and lab hardware in under 60 seconds. Direct to maintenance with no login required.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Button to="/report" variant="primary" size="lg" icon={<Plus className="w-4 h-4" strokeWidth={1.75} />} className="w-full sm:w-auto">
                Report an issue
              </Button>
              <Button to="/track" variant="outline" size="lg" icon={<Search className="w-4 h-4" strokeWidth={1.75} />} className="w-full sm:w-auto">
                Track report status
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 animate-fadeIn">
            <HeroRoutingDiagram />
          </div>
        </div>
      </section>

      {/* 3-Step Workflow */}
      <section className="py-12 md:py-16 px-gutter w-full">
        <div className="max-w-container-max mx-auto">
          <div className="mb-8 md:mb-10 max-w-3xl">
            <span className="text-xs font-headline font-medium text-primary inline-block mb-2">
              How it works
            </span>
            <h2 className="text-2xl md:text-3xl font-headline font-semibold text-on-surface mb-2.5 tracking-tight">
              From fault photo to repair queue
            </h2>
            <p className="text-base font-sans text-on-surface-variant leading-relaxed">
              Capture live evidence, record the room and asset tag, and follow progress with your Ticket ID
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WORKFLOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-surface-container-lowest p-6 rounded-2xl border border-on-background/10 shadow-subtle flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                    <span className="font-mono text-xs font-medium text-outline tabular-nums">
                      {item.step}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-headline font-semibold text-lg text-on-surface mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm font-sans text-on-surface-variant leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Institutional Lab Context */}
      <section className="py-12 md:py-16 px-gutter bg-surface-container-low border-t border-on-background/10">
        <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="md:col-span-6">
            <RepairLifecycleDiagram />
          </div>
          <div className="md:col-span-6 flex flex-col items-start gap-4">
            <span className="text-xs font-headline font-medium text-primary">
              Shared room triage
            </span>
            <h2 className="text-2xl md:text-3xl font-headline font-semibold text-on-background tracking-tight">
              Matching reports merge into one prioritized ticket
            </h2>
            <p className="text-base font-sans text-on-surface-variant leading-relaxed">
              When multiple students flag the same tagged equipment, CampusPlus combines them automatically to raise dispatch priority and records every step from Logged to Resolved.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Button to="/track" variant="primary" size="md" icon={<ArrowRight className="w-4 h-4" strokeWidth={1.75} />}>
                Track a ticket status
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
