import { useEffect, useState } from 'react';

interface SimProc {
  pid: number;
  name: string;
  user: string;
  cpu: number;
  mem: number;
  state: 'RUN' | 'SLEEP' | 'ACTIVE';
}

const BASE_PROCS: SimProc[] = [
  { pid: 1042, name: 'retainops-agentd --guardrails', user: 'hexx', cpu: 18.4, mem: 14.2, state: 'ACTIVE' },
  { pid: 1108, name: 'perag-dag-planner --tests=52/52', user: 'hexx', cpu: 11.2, mem: 9.8, state: 'RUN' },
  { pid: 1219, name: 'nckh-belief-sim --topologies=4', user: 'hexx', cpu: 24.6, mem: 12.1, state: 'RUN' },
  { pid: 1304, name: 'sumo-traci-judge --modal-worker', user: 'hexx', cpu: 8.7, mem: 7.4, state: 'SLEEP' },
  { pid: 1451, name: 'simple-physics-cpp17 --gjk-epa', user: 'hexx', cpu: 14.1, mem: 6.3, state: 'ACTIVE' },
  { pid: 1580, name: 'sanctum-compositor (hyprland-web)', user: 'hexx', cpu: 3.9, mem: 4.8, state: 'ACTIVE' },
];

export function BtopApp() {
  const [cpuHistory, setCpuHistory] = useState<number[]>([32, 41, 38, 44, 52, 47, 39, 43, 49, 45, 42, 48]);
  const [procs, setProcs] = useState<SimProc[]>(BASE_PROCS);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      if (document.hidden) return;
      setProcs((prev) =>
        prev.map((p) => ({
          ...p,
          cpu: Math.max(1.2, Number((p.cpu + (Math.random() - 0.48) * 3.5).toFixed(1))),
        }))
      );
      setCpuHistory((prev) => [...prev.slice(1), Math.round(32 + Math.random() * 28)]);
    }, 1400);
    return () => clearInterval(id);
  }, []);

  const currentCpu = cpuHistory[cpuHistory.length - 1];

  return (
    <div className="h-full overflow-y-auto sanctum-scroll bg-[#05070C] p-4 space-y-4 font-mono-tech text-xs">
      <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
        <span className="text-[var(--gold)] font-semibold tracking-wider">
          BTOP++ // SANCTUM TELEMETRY
        </span>
        <span className="text-[10px] text-[var(--ok)]">SIMULATED / NOT YOUR DEVICE</span>
      </div>

      {/* CPU & Memory Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="border border-[var(--line-strong)] bg-[#080A12] p-3">
          <div className="flex justify-between text-[11px] mb-2">
            <span className="text-[var(--warn)]">CPU LOAD (SIMULATED)</span>
            <span className="text-[var(--ok)] font-semibold">{currentCpu}%</span>
          </div>
          <div className="h-14 flex items-end gap-1 border border-[var(--line)] bg-[#04050A] p-1.5">
            {cpuHistory.map((val, i) => (
              <div
                key={i}
                className="flex-1 bg-gradient-to-t from-[var(--gold)] to-[var(--neon)] transition-all duration-300"
                style={{ height: `${val}%` }}
              />
            ))}
          </div>
        </div>

        <div className="border border-[var(--line-strong)] bg-[#080A12] p-3 space-y-2.5">
          <div className="flex justify-between text-[11px]">
            <span className="text-[var(--warn)]">MEMORY // 16.0 GiB</span>
            <span className="text-[var(--neon)] font-semibold">8.74 GiB (54.6%)</span>
          </div>
          <div className="h-2.5 bg-[var(--line)] overflow-hidden">
            <div className="h-full w-[54.6%] bg-[var(--neon)]" />
          </div>
          <div className="grid grid-cols-2 gap-2 text-[10px] text-[var(--dim)] pt-1">
            <div>KERNEL: 6.12-arch1</div>
            <div>UPTIME: 14d 07h</div>
            <div>AGENTS: 3 ACTIVE</div>
            <div>RICE: SANCTUM</div>
          </div>
        </div>
      </div>

      {/* Process Table */}
      <div className="border border-[var(--line-strong)] bg-[#080A12] overflow-x-auto">
        <table className="w-full text-left border-collapse text-[11px]">
          <thead>
            <tr className="border-b border-[var(--line)] text-[var(--warn)] bg-[#04050A]">
              <th className="py-2 px-2.5">PID</th>
              <th className="py-2 px-2.5">PROCESS / PROJECT</th>
              <th className="py-2 px-2.5">CPU%</th>
              <th className="py-2 px-2.5">MEM%</th>
              <th className="py-2 px-2.5">STATE</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--line)]/60">
            {procs.map((p) => (
              <tr key={p.pid} className="hover:bg-[var(--surface-2)]">
                <td className="py-2 px-2.5 text-[var(--dim)] tabular-nums">{p.pid}</td>
                <td className="py-2 px-2.5 text-[var(--text)]">{p.name}</td>
                <td className="py-2 px-2.5 text-[var(--neon)] tabular-nums">{p.cpu.toFixed(1)}%</td>
                <td className="py-2 px-2.5 text-[var(--gold)] tabular-nums">{p.mem.toFixed(1)}%</td>
                <td className="py-2 px-2.5">
                  <span
                    className={`text-[10px] px-1.5 py-0.5 border ${
                      p.state === 'ACTIVE'
                        ? 'border-[var(--ok)]/50 text-[var(--ok)]'
                        : p.state === 'RUN'
                          ? 'border-[var(--neon)]/50 text-[var(--neon)]'
                          : 'border-[var(--line-strong)] text-[var(--dim)]'
                    }`}
                  >
                    {p.state}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
