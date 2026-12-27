import {
  BarChart3,
  Building2,
  CheckCircle2,
  Hand,
  MapPin,
  ShieldCheck,
  TrendingUp,
  User,
} from 'lucide-react';

function RaasVisual() {
  return (
    <div className="w-full h-full bg-paper dot-grid p-4 sm:p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-coral/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-marigold/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-moss/70" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-inkSoft bg-cream/90 border border-ink/10 rounded-full px-2.5 py-0.5">
          Leaflet · OpenStreetMap · MySQL
        </span>
      </div>

      <div className="grid grid-cols-[1.2fr_0.8fr] gap-3 flex-1 mt-3">
        <div className="relative rounded-2xl bg-cream border border-ink/10 overflow-hidden p-3 shadow-sm">
          <svg
            viewBox="0 0 220 120"
            className="w-full h-full"
            fill="none"
            aria-hidden="true"
          >
            <path d="M0 32 H220" stroke="#efe8d8" strokeWidth="5" />
            <path d="M0 78 H220" stroke="#efe8d8" strokeWidth="4" />
            <path d="M48 0 V120" stroke="#efe8d8" strokeWidth="4" />
            <path d="M126 0 V120" stroke="#efe8d8" strokeWidth="6" />
            <path d="M180 0 V120" stroke="#efe8d8" strokeWidth="3" />
            <path
              d="M12 108 C 58 84, 88 52, 126 52 C 160 52, 180 28, 208 18"
              stroke="#4c6b52"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <circle cx="52" cy="34" r="14" fill="#c1554a" fillOpacity="0.16" />
            <circle cx="52" cy="34" r="5" fill="#c1554a" />
            <circle cx="126" cy="52" r="18" fill="#c9862b" fillOpacity="0.18" />
            <circle cx="126" cy="52" r="6" fill="#c9862b" />
            <circle cx="176" cy="78" r="12" fill="#c1554a" fillOpacity="0.14" />
            <circle cx="176" cy="78" r="4.5" fill="#c1554a" />
          </svg>
          <div className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-cream/95 border border-ink/10 px-2 py-0.5 font-mono text-[9px] text-inkSoft">
            <MapPin size={10} className="text-coral" />
            Hotspot Map
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {['Accidents', 'Fatalities', 'Injuries'].map((label, idx) => (
            <div
              key={label}
              className="flex-1 rounded-xl bg-cream border border-ink/10 px-3 py-1.5 flex items-center justify-between"
            >
              <span className="font-mono text-[10px] text-inkSoft">{label}</span>
              <span
                className={`w-6 h-1.5 rounded-full ${
                  idx === 0
                    ? 'bg-marigold'
                    : idx === 1
                    ? 'bg-coral'
                    : 'bg-moss'
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between">
        <span className="stamp text-lg text-inkSoft leading-none">
          interactive preview placeholder
        </span>
        <span className="font-mono text-[10px] text-marigold-dark">
          Flask API → Dashboard
        </span>
      </div>
    </div>
  );
}

function PlacementVisual() {
  return (
    <div className="w-full h-full bg-paper dot-grid p-4 sm:p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-coral/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-marigold/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-moss/70" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-inkSoft bg-cream/90 border border-ink/10 rounded-full px-2.5 py-0.5">
          Scikit-learn · Streamlit · Plotly
        </span>
      </div>

      <div className="grid grid-cols-[1.1fr_0.9fr] gap-3 flex-1 mt-3">
        <div className="rounded-2xl bg-cream border border-ink/10 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-inkSoft inline-flex items-center gap-1">
              <BarChart3 size={11} className="text-marigold-dark" />
              Feature Analysis
            </span>
          </div>
          <div className="flex items-end gap-2 h-20 pt-2">
            {[
              { h: '48%', c: 'bg-moss/70' },
              { h: '72%', c: 'bg-marigold/80' },
              { h: '58%', c: 'bg-moss' },
              { h: '88%', c: 'bg-marigold-dark' },
              { h: '64%', c: 'bg-coral/70' },
              { h: '78%', c: 'bg-moss-dark/80' },
            ].map((bar, i) => (
              <div
                key={i}
                className={`flex-1 rounded-t-md ${bar.c}`}
                style={{ height: bar.h }}
              />
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-cream border border-ink/10 p-3 flex flex-col justify-center gap-2.5">
          <div className="inline-flex items-center gap-1.5 text-moss-dark font-mono text-[10px]">
            <TrendingUp size={12} />
            Classification
          </div>
          <div className="space-y-1.5">
            <div className="h-2 rounded-full bg-paperDim overflow-hidden">
              <div className="h-full w-4/5 bg-moss rounded-full" />
            </div>
            <div className="h-2 rounded-full bg-paperDim overflow-hidden">
              <div className="h-full w-3/5 bg-marigold rounded-full" />
            </div>
            <div className="h-2 rounded-full bg-paperDim overflow-hidden">
              <div className="h-full w-2/5 bg-coral/80 rounded-full" />
            </div>
          </div>
          <span className="font-mono text-[9px] text-inkSoft">
            SQLite-backed reporting
          </span>
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between">
        <span className="stamp text-lg text-inkSoft leading-none">
          visual reporting placeholder
        </span>
        <span className="font-mono text-[10px] text-moss-dark">
          Predict → Visualize
        </span>
      </div>
    </div>
  );
}

function GestureVisual() {
  const nodes = [
    [60, 96],
    [44, 80],
    [34, 62],
    [28, 44],
    [24, 30],
    [52, 62],
    [50, 40],
    [50, 24],
    [51, 14],
    [62, 60],
    [63, 36],
    [64, 20],
    [65, 10],
    [72, 64],
    [76, 42],
    [79, 28],
    [82, 18],
    [80, 72],
    [88, 56],
    [94, 44],
    [98, 34],
  ];

  const bones = [
    [0, 1], [1, 2], [2, 3], [3, 4],
    [0, 5], [5, 6], [6, 7], [7, 8],
    [0, 9], [9, 10], [10, 11], [11, 12],
    [0, 13], [13, 14], [14, 15], [15, 16],
    [0, 17], [17, 18], [18, 19], [19, 20],
    [5, 9], [9, 13], [13, 17],
  ];

  return (
    <div className="w-full h-full bg-paper dot-grid p-4 sm:p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-coral/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-marigold/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-moss/70" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-inkSoft bg-cream/90 border border-ink/10 rounded-full px-2.5 py-0.5">
          OpenCV · MediaPipe
        </span>
      </div>

      <div className="grid grid-cols-[0.9fr_1.1fr] gap-3 flex-1 mt-3 items-stretch">
        <div className="rounded-2xl bg-ink text-cream p-3 flex items-center justify-center relative overflow-hidden">
          <svg
            viewBox="0 0 120 112"
            className="w-full h-full max-h-[120px]"
            fill="none"
            aria-hidden="true"
          >
            {bones.map(([a, b], idx) => (
              <line
                key={idx}
                x1={nodes[a][0]}
                y1={nodes[a][1]}
                x2={nodes[b][0]}
                y2={nodes[b][1]}
                stroke="#e8b85e"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ))}
            {nodes.map(([x, y], idx) => (
              <circle
                key={idx}
                cx={x}
                cy={y}
                r={idx === 0 ? 3.5 : 2.6}
                fill="#fffdf8"
              />
            ))}
          </svg>
        </div>

        <div className="rounded-2xl bg-cream border border-ink/10 p-3 flex flex-col justify-center gap-2">
          <div className="inline-flex items-center gap-1.5 text-marigold-dark font-mono text-[10px]">
            <Hand size={12} />
            21 Hand Landmarks
          </div>
          <div className="rounded-xl bg-paperDim/70 border border-ink/10 px-3 py-2 font-mono text-xs text-ink">
            Gesture → Text
          </div>
          <p className="text-[11px] text-inkSoft leading-snug">
            Output stabilization buffer reduces real-time frame jitter.
          </p>
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between">
        <span className="stamp text-lg text-inkSoft leading-none">
          landmark pipeline placeholder
        </span>
        <span className="font-mono text-[10px] text-coral">
          Real-Time CV
        </span>
      </div>
    </div>
  );
}

function CivisVisual() {
  const roles = [
    { label: 'Citizen', sub: 'Submit & Track', Icon: User, color: 'text-moss-dark bg-moss/10 border-moss/30' },
    { label: 'Department', sub: 'Review & Update', Icon: Building2, color: 'text-marigold-dark bg-marigold/10 border-marigold/30' },
    { label: 'Admin', sub: 'Oversee Workflow', Icon: ShieldCheck, color: 'text-coral bg-coral/10 border-coral/30' },
  ];

  return (
    <div className="w-full h-full bg-paper dot-grid p-4 sm:p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-coral/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-marigold/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-moss/70" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-inkSoft bg-cream/90 border border-ink/10 rounded-full px-2.5 py-0.5">
          MERN · MongoDB Atlas
        </span>
      </div>

      <div className="flex-1 mt-3 rounded-2xl bg-cream border border-ink/10 p-3 flex flex-col justify-center gap-2.5">
        <div className="grid grid-cols-3 gap-2">
          {roles.map(({ label, sub, Icon, color }) => (
            <div
              key={label}
              className="rounded-xl border border-ink/10 bg-paper/60 p-2 text-center flex flex-col items-center gap-1.5"
            >
              <span
                className={`w-7 h-7 rounded-full border flex items-center justify-center ${color}`}
              >
                <Icon size={13} />
              </span>
              <span className="font-mono text-[10px] font-medium text-ink">
                {label}
              </span>
              <span className="text-[9px] text-inkSoft leading-tight">
                {sub}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 rounded-xl bg-paperDim/60 px-3 py-1.5 font-mono text-[9px] text-inkSoft">
          <span className="inline-flex items-center gap-1 text-moss-dark">
            <CheckCircle2 size={11} />
            REST API Workflow
          </span>
          <span>Submitted → Assigned → Resolved</span>
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between">
        <span className="stamp text-lg text-inkSoft leading-none">
          role workflow placeholder
        </span>
        <span className="font-mono text-[10px] text-moss-dark">
          Civis Platform
        </span>
      </div>
    </div>
  );
}

const visualMap = {
  raas: RaasVisual,
  placement: PlacementVisual,
  gesture: GestureVisual,
  civis: CivisVisual,
};

export function ProjectVisual({ type, badge }) {
  const Visual = visualMap[type] || RaasVisual;

  return (
    <div className="relative aspect-[16/9] overflow-hidden bg-paperDim border-b border-ink/10">
      <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
        <Visual />
      </div>
      {badge && (
        <span className="stamp absolute top-3 left-3 bg-cream/95 border-2 border-moss text-moss-dark rounded-full px-3 py-0.5 text-sm leading-tight -rotate-2.5 shadow-stamp">
          {badge}
        </span>
      )}
    </div>
  );
}
