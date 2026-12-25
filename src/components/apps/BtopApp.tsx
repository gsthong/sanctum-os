import { useEffect, useMemo, useState } from 'react';
import { AppId, useOsStore } from '../../store/osStore';

type SortKey = 'cpu' | 'mem' | 'pid';

interface SimProc {
  pid: number;
  name: string;
  args: string;
  user: string;
  cpu: number;
  mem: number;
  state: 'RUN' | 'SLEEP' | 'ACTIVE';
  appId?: AppId;
  projectId?: string;
}

const SPARK_GLYPHS = ['▁', '▂', '▃', '▄', '▅', '▆', '▇', '█'] as const;

const BASE_PROCS: SimProc[] = [
  {
    pid: 1042,
    name: 'retainops-agentd',
    args: '--pipeline=3-agent --guardrails --hitl=80/15/5',
    user: 'hexx',
    cpu: 18.4,
    mem: 14.2,
    state: 'ACTIVE',
    appId: 'litany',
    projectId: 'retainops',
  },
  {
    pid: 1108,
    name: 'perag-dag-planner',
    args: '--local-first --tests=52/52',
    user: 'hexx',
    cpu: 11.2,
    mem: 9.8,
    state: 'RUN',
    appId: 'litany',
    projectId: 'perag',
  },
  {
    pid: 1219,
    name: 'nckh-belief-sim',
    args: '--topologies=4 --icaart-2027 --eps=0.15',
    user: 'hexx',
    cpu: 24.6,
    mem: 12.1,
    state: 'RUN',
    appId: 'codex',
  },
  {
    pid: 1304,
    name: 'sumo-traci-judge',
    args: '--modal-worker --tiers=3 --replay',
    user: 'hexx',
    cpu: 8.7,
    mem: 7.4,
    state: 'SLEEP',
    appId: 'litany',
    projectId: 'traffic-oj',
  },
  {
    pid: 1451,
    name: 'simple-physics-cpp17',
    args: '--aabb-tree --gjk-epa --seq-impulse',
    user: 'hexx',
    cpu: 14.1,
    mem: 6.3,
    state: 'ACTIVE',
    appId: 'litany',
    projectId: 'physics-engine',
  },
  {
    pid: 1580,
    name: 'sanctum-compositor',
    args: '--wayland --hyprland-tile --fish=4.0',
    user: 'hexx',
    cpu: 3.9,
    mem: 4.8,
    state: 'ACTIVE',
    appId: 'terminal',
  },
];

function toSparkChar(pct: number): string {
  const clamped = Math.max(0, Math.min(100, pct));
  const idx = Math.min(SPARK_GLYPHS.length - 1, Math.floor((clamped / 100) * SPARK_GLYPHS.length));
  return SPARK_GLYPHS[idx];
}

function blockMeter(pct: number, width = 10): string {
  const clamped = Math.max(0, Math.min(100, pct));
  const filled = Math.round((clamped / 100) * width);
  return '█'.repeat(filled) + '░'.repeat(Math.max(0, width - filled));
}

export function BtopApp() {
  const openApp = useOsStore((s) => s.openApp);

  const [paused, setPaused] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>('cpu');
  const [sortAsc, setSortAsc] = useState(false);
  const [selectedPid, setSelectedPid] = useState<number>(1219);
  const [cpuHistory, setCpuHistory] = useState<number[]>([
    26, 31, 29, 34, 38, 42, 37, 41, 45, 48, 44, 39, 43, 51, 47, 42, 46, 53, 49, 44, 41, 47, 50, 46,
    43, 45, 48, 44, 42, 47, 45, 48,
  ]);
  const [cores, setCores] = useState<number[]>([54, 41, 63, 38, 49, 32, 58, 29]);
  const [netDown, setNetDown] = useState<number[]>([18, 24, 32, 27, 44, 51, 36, 29, 41, 48, 38, 33, 42, 39, 46, 40]);
  const [netUp, setNetUp] = useState<number[]>([8, 12, 10, 14, 19, 15, 11, 9, 13, 16, 12, 10, 14, 12, 15, 11]);
  const [procs, setProcs] = useState<SimProc[]>(BASE_PROCS);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      if (document.hidden) return;
      setProcs((prev) =>
        prev.map((p) => ({
          ...p,
          cpu: Math.max(1.2, Math.min(48, Number((p.cpu + (Math.random() - 0.48) * 3.2).toFixed(1)))),
        }))
      );
      setCores((prev) =>
        prev.map((c) => Math.max(8, Math.min(94, Math.round(c + (Math.random() - 0.5) * 14))))
      );
      setCpuHistory((prev) => [...prev.slice(1), Math.round(30 + Math.random() * 34)]);
      setNetDown((prev) => [...prev.slice(1), Math.round(16 + Math.random() * 48)]);
      setNetUp((prev) => [...prev.slice(1), Math.round(6 + Math.random() * 18)]);
    }, 1500);
    return () => clearInterval(id);
  }, [paused]);

  const sortedProcs = useMemo(() => {
    return [...procs].sort((a, b) => {
      const diff =
        sortBy === 'cpu' ? a.cpu - b.cpu : sortBy === 'mem' ? a.mem - b.mem : a.pid - b.pid;
      return sortAsc ? diff : -diff;
    });
  }, [procs, sortBy, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortBy === key) {
      setSortAsc((v) => !v);
    } else {
      setSortBy(key);
      setSortAsc(key === 'pid');
    }
  };

  const currentCpu = cpuHistory[cpuHistory.length - 1];
  const selectedProc = procs.find((p) => p.pid === selectedPid) ?? sortedProcs[0];
  const sparkline = cpuHistory.map(toSparkChar).join('');
  const downSpark = netDown.map(toSparkChar).join('');
  const upSpark = netUp.map(toSparkChar).join('');

  return (
    <div
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === ' ') {
          e.preventDefault();
          setPaused((p) => !p);
        } else if (e.key.toLowerCase() === 'c') {
          toggleSort('cpu');
        } else if (e.key.toLowerCase() === 'm') {
          toggleSort('mem');
        } else if (e.key.toLowerCase() === 'p') {
          toggleSort('pid');
        }
      }}
      className="h-full flex flex-col bg-[var(--bg-code)] text-[var(--text)] font-mono-tech text-[11px] overflow-hidden focus:outline-none"
    >
      {/* Top TUI Status Strip */}
      <div className="px-3 py-1.5 border-b border-[var(--line)] bg-[var(--bg-panel)] flex flex-wrap items-center justify-between gap-2 shrink-0 text-[10px]">
        <div className="flex items-center gap-2">
          <span className="text-[var(--gold)] font-semibold">btop++ 1.4.7</span>
          <span className="text-[var(--line-strong)]">│</span>
          <span className="text-[var(--dim)]">hexx@arch · 6.12.1-arch1-1</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="px-1.5 py-0.5 rounded-[2px] border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--dim)] hover:text-[var(--gold)] cursor-pointer"
          >
            {paused ? 'RESUME' : 'PAUSE'}
          </button>
          <span className="text-[var(--ok)]">SIMULATED TELEMETRY</span>
        </div>
      </div>

      {/* Main Scrollable TUI Panes */}
      <div className="flex-1 overflow-y-auto sanctum-scroll p-3 space-y-2.5">
        {/* BOX 1: CPU */}
        <section className="border border-[var(--line-strong)] bg-[var(--bg-panel)]">
          <div className="px-2.5 py-1 border-b border-[var(--line)] flex flex-wrap items-center justify-between gap-2 text-[10px]">
            <span className="text-[var(--gold)] font-semibold">┌─ cpu ──</span>
            <span className="text-[var(--dim)] tabular-nums">
              load 0.84 0.72 0.65 · 3.80 GHz · 48°C · up 14d 07h
            </span>
          </div>

          <div className="p-2.5 grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-3">
            {/* Sparkline + Bar History */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[10px] tabular-nums">
                <span className="text-[var(--dim)]">TOTAL UTILIZATION</span>
                <span className="text-[var(--neon)] font-semibold">{currentCpu}%</span>
              </div>

              {/* Unicode Block Sparkline */}
              <div
                aria-label={`CPU history sparkline ${currentCpu}%`}
                className="border border-[var(--line)] bg-[var(--bg-code)] px-2.5 py-2 space-y-1.5"
              >
                <div className="text-[14px] leading-none tracking-[0.04em] text-[var(--neon)] overflow-hidden whitespace-nowrap select-none">
                  {sparkline}
                </div>
                <div className="h-9 flex items-end gap-[2px]">
                  {cpuHistory.map((val, i) => (
                    <div
                      key={i}
                      className="flex-1 transition-all duration-300"
                      style={{
                        height: `${val}%`,
                        backgroundColor:
                          val > 58 ? 'var(--warn)' : val > 44 ? 'var(--gold)' : 'var(--neon)',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* 8-Core Micro Bars */}
            <div className="grid grid-cols-2 gap-x-3 gap-y-1 content-center text-[10px] tabular-nums">
              {cores.map((val, idx) => (
                <div key={idx} className="flex items-center justify-between gap-1.5">
                  <span className="text-[var(--muted)]">C{idx}</span>
                  <span
                    className={
                      val > 65
                        ? 'text-[var(--warn)]'
                        : val > 45
                          ? 'text-[var(--gold)]'
                          : 'text-[var(--neon)]'
                    }
                  >
                    {blockMeter(val, 8)}
                  </span>
                  <span className="text-[var(--dim)] w-7 text-right">{val}%</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BOX 2: MEM + NET */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {/* MEM Box */}
          <section className="border border-[var(--line-strong)] bg-[var(--bg-panel)]">
            <div className="px-2.5 py-1 border-b border-[var(--line)] flex items-center justify-between text-[10px]">
              <span className="text-[var(--gold)] font-semibold">┌─ mem ──</span>
              <span className="text-[var(--dim)] tabular-nums">16.0 GiB DDR5</span>
            </div>
            <div className="p-2.5 space-y-1.5 text-[10px] tabular-nums">
              <div className="flex items-center justify-between">
                <span className="text-[var(--dim)]">Used</span>
                <span className="text-[var(--gold)]">{blockMeter(55, 16)}</span>
                <span className="text-[var(--text)]">8.74 GiB</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--dim)]">Cache</span>
                <span className="text-[var(--neon)]">{blockMeter(20, 16)}</span>
                <span className="text-[var(--dim)]">3.12 GiB</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--dim)]">Avail</span>
                <span className="text-[var(--ok)]">{blockMeter(26, 16)}</span>
                <span className="text-[var(--dim)]">4.14 GiB</span>
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-[var(--line)]">
                <span className="text-[var(--muted)]">Swap</span>
                <span className="text-[var(--muted)]">{blockMeter(10, 16)}</span>
                <span className="text-[var(--muted)]">0.42 / 4.0 GiB</span>
              </div>
            </div>
          </section>

          {/* NET Box */}
          <section className="border border-[var(--line-strong)] bg-[var(--bg-panel)]">
            <div className="px-2.5 py-1 border-b border-[var(--line)] flex items-center justify-between text-[10px]">
              <span className="text-[var(--gold)] font-semibold">┌─ net ──</span>
              <span className="text-[var(--dim)]">wlan0 · 127.0.0.1</span>
            </div>
            <div className="p-2.5 space-y-2 text-[10px] tabular-nums">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[var(--neon)]">▼ RX</span>
                <span className="text-[var(--neon)] tracking-wider text-xs">{downSpark}</span>
                <span className="text-[var(--text)]">
                  {(netDown[netDown.length - 1] * 0.12).toFixed(1)} MiB/s
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[var(--gold)]">▲ TX</span>
                <span className="text-[var(--gold)] tracking-wider text-xs">{upSpark}</span>
                <span className="text-[var(--dim)]">
                  {(netUp[netUp.length - 1] * 0.08).toFixed(1)} MiB/s
                </span>
              </div>
              <div className="pt-1 border-t border-[var(--line)] flex items-center justify-between text-[var(--muted)]">
                <span>AGENTS: 3 ACTIVE</span>
                <span>RICE: RYOKU-OBSIDIAN</span>
              </div>
            </div>
          </section>
        </div>

        {/* BOX 3: PROCESSES */}
        <section className="border border-[var(--line-strong)] bg-[var(--bg-panel)]">
          <div className="px-2.5 py-1 border-b border-[var(--line)] flex flex-wrap items-center justify-between gap-2 text-[10px]">
            <span className="text-[var(--gold)] font-semibold">
              ┌─ proc ({procs.length}) ──
            </span>
            <div className="flex items-center gap-1.5">
              <span className="text-[var(--muted)]">sort:</span>
              {(['cpu', 'mem', 'pid'] as SortKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleSort(key)}
                  className={`px-1.5 py-0.5 rounded-[2px] border uppercase cursor-pointer ${
                    sortBy === key
                      ? 'border-[var(--border-active)] bg-[var(--gold-soft)] text-[var(--gold)]'
                      : 'border-[var(--line)] text-[var(--dim)] hover:text-[var(--text)]'
                  }`}
                >
                  {key}
                  {sortBy === key ? (sortAsc ? ' ▲' : ' ▼') : ''}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[10.5px] tabular-nums">
              <thead>
                <tr className="border-b border-[var(--line)] bg-[var(--bg-code)] text-[var(--muted)]">
                  <th className="py-1.5 px-2.5">PID</th>
                  <th className="py-1.5 px-2.5">PROGRAM</th>
                  <th className="py-1.5 px-2.5">CPU%</th>
                  <th className="py-1.5 px-2.5">MEM%</th>
                  <th className="py-1.5 px-2.5">STATE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {sortedProcs.map((p) => {
                  const selected = selectedProc?.pid === p.pid;
                  return (
                    <tr
                      key={p.pid}
                      onClick={() => setSelectedPid(p.pid)}
                      className={`cursor-pointer transition-colors ${
                        selected ? 'bg-[var(--surface-2)]' : 'hover:bg-[var(--surface)]'
                      }`}
                    >
                      <td className="py-1.5 px-2.5 text-[var(--muted)]">{p.pid}</td>
                      <td className="py-1.5 px-2.5">
                        <span className={selected ? 'text-[var(--gold)] font-semibold' : 'text-[var(--text)]'}>
                          {p.name}
                        </span>
                        <span className="hidden sm:inline text-[var(--muted)] ml-2">{p.args}</span>
                      </td>
                      <td className="py-1.5 px-2.5 text-[var(--neon)]">
                        <span className="mr-1.5 text-[9px] text-[var(--line-strong)]">
                          {blockMeter(p.cpu * 2, 5)}
                        </span>
                        {p.cpu.toFixed(1)}%
                      </td>
                      <td className="py-1.5 px-2.5 text-[var(--gold)]">{p.mem.toFixed(1)}%</td>
                      <td className="py-1.5 px-2.5">
                        <span
                          className={`text-[9.5px] px-1.5 py-0.5 rounded-[2px] border ${
                            p.state === 'ACTIVE'
                              ? 'border-[var(--ok)]/50 text-[var(--ok)]'
                              : p.state === 'RUN'
                                ? 'border-[var(--neon)]/50 text-[var(--neon)]'
                                : 'border-[var(--line-strong)] text-[var(--muted)]'
                          }`}
                        >
                          {p.state}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Selected Process Detail Strip */}
          {selectedProc && (
            <div className="px-2.5 py-1.5 border-t border-[var(--line)] bg-[var(--bg-code)] flex flex-wrap items-center justify-between gap-2 text-[10px]">
              <span className="text-[var(--dim)] truncate">
                <span className="text-[var(--gold)]">pid {selectedProc.pid}</span> ·{' '}
                {selectedProc.name} {selectedProc.args}
              </span>
              {selectedProc.appId && (
                <button
                  type="button"
                  onClick={() =>
                    openApp(
                      selectedProc.appId!,
                      selectedProc.projectId ? { projectId: selectedProc.projectId } : undefined
                    )
                  }
                  className="px-2 py-0.5 rounded-[2px] border border-[var(--border-active)] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--void)] cursor-pointer shrink-0 transition-colors"
                >
                  inspect →
                </button>
              )}
            </div>
          )}
        </section>
      </div>

      {/* Bottom Keybind Strip */}
      <div className="px-3 py-1 border-t border-[var(--line)] bg-[var(--surface)] flex items-center justify-between text-[10px] text-[var(--muted)] shrink-0">
        <span>[c] cpu · [m] mem · [p] pid · [space] pause</span>
        <span className="text-[var(--dim)]">sort: {sortBy.toUpperCase()}</span>
      </div>
    </div>
  );
}
