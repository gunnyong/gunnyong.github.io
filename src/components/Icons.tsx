import type { TechIconKey } from "../data/profile";

interface IconProps {
  class?: string;
  size?: number;
}

function SvgBase(props: IconProps & { children: any; strokeWidth?: number }) {
  return (
    <svg
      class={props.class}
      xmlns="http://www.w3.org/2000/svg"
      width={props.size ?? 18}
      height={props.size ?? 18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width={props.strokeWidth ?? 2}
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      {props.children}
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 17} class={props.class}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </SvgBase>
  );
}

export function GitHubIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 17} class={props.class}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </SvgBase>
  );
}

export function TerminalIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 15} class={props.class}>
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" x2="20" y1="19" y2="19" />
    </SvgBase>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 17} class={props.class}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </SvgBase>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 16} class={props.class}>
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </SvgBase>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 16} class={props.class} strokeWidth={2.2}>
      <path d="M20 6 9 17l-5-5" />
    </SvgBase>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 20} class={props.class}>
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </SvgBase>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 18} class={props.class}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </SvgBase>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 18} class={props.class}>
      <path d="m6 9 6 6 6-6" />
    </SvgBase>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 18} class={props.class}>
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </SvgBase>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 18} class={props.class}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </SvgBase>
  );
}

export function CloudIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 18} class={props.class}>
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </SvgBase>
  );
}

export function KubernetesIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 18} class={props.class}>
      <polygon points="12 2 20 6.5 21 15.5 15 21 9 21 3 15.5 4 6.5 12 2" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v7" />
      <path d="m19.5 7.5-5.2 3" />
      <path d="m19 16.5-4.8-3" />
      <path d="m5 16.5 4.8-3" />
      <path d="m4.5 7.5 5.2 3" />
    </SvgBase>
  );
}

export function ContainerIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 18} class={props.class}>
      <path d="m21 16-9 5-9-5V8l9-5 9 5v8Z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" x2="12" y1="22.08" y2="12" />
    </SvgBase>
  );
}

export function GitBranchIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 18} class={props.class}>
      <line x1="6" x2="6" y1="3" y2="15" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </SvgBase>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 18} class={props.class}>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </SvgBase>
  );
}

export function NetworkIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 18} class={props.class}>
      <rect x="16" y="16" width="6" height="6" rx="1" />
      <rect x="2" y="16" width="6" height="6" rx="1" />
      <rect x="9" y="2" width="6" height="6" rx="1" />
      <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
      <path d="M12 12V8" />
    </SvgBase>
  );
}

export function ServerIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 18} class={props.class}>
      <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
      <line x1="6" x2="6.01" y1="6" y2="6" />
      <line x1="6" x2="6.01" y1="18" y2="18" />
    </SvgBase>
  );
}

export function DatabaseIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 18} class={props.class}>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5V19A9 3 0 0 0 21 19V5" />
      <path d="M3 12A9 3 0 0 0 21 12" />
    </SvgBase>
  );
}

export function CpuIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 18} class={props.class}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M15 2v2M9 2v2M15 20v2M9 20v2M2 15h2M2 9h2M20 15h2M20 9h2" />
    </SvgBase>
  );
}

export function ActivityIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 18} class={props.class}>
      <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
    </SvgBase>
  );
}

export function LayersIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 18} class={props.class}>
      <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
    </SvgBase>
  );
}

export function ZapIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 18} class={props.class}>
      <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
    </SvgBase>
  );
}

export function SparklesIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 16} class={props.class}>
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </SvgBase>
  );
}

export function CommandIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 16} class={props.class}>
      <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
    </SvgBase>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 16} class={props.class}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </SvgBase>
  );
}

export function SlidersIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 16} class={props.class}>
      <line x1="21" x2="14" y1="4" y2="4" />
      <line x1="10" x2="3" y1="4" y2="4" />
      <line x1="21" x2="12" y1="12" y2="12" />
      <line x1="8" x2="3" y1="12" y2="12" />
      <line x1="21" x2="16" y1="20" y2="20" />
      <line x1="12" x2="3" y1="20" y2="20" />
      <line x1="14" x2="14" y1="2" y2="6" />
      <line x1="8" x2="8" y1="10" y2="14" />
      <line x1="16" x2="16" y1="18" y2="22" />
    </SvgBase>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 15} class={props.class}>
      <polygon points="6 3 20 12 6 21 6 3" />
    </SvgBase>
  );
}

export function PauseIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 15} class={props.class}>
      <rect x="6" y="4" width="4" height="16" />
      <rect x="14" y="4" width="4" height="16" />
    </SvgBase>
  );
}

export function RotateCcwIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 15} class={props.class}>
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </SvgBase>
  );
}

export function EyeIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 16} class={props.class}>
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
      <circle cx="12" cy="12" r="3" />
    </SvgBase>
  );
}

export function ExternalLinkIcon(props: IconProps) {
  return (
    <SvgBase size={props.size ?? 15} class={props.class}>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </SvgBase>
  );
}

export function TechIcon(props: { name: TechIconKey; size?: number; class?: string }) {
  const s = props.size ?? 16;
  const c = props.class;
  switch (props.name) {
    case "cloud":
      return <CloudIcon size={s} class={c} />;
    case "k8s":
      return <KubernetesIcon size={s} class={c} />;
    case "container":
      return <ContainerIcon size={s} class={c} />;
    case "git":
      return <GitBranchIcon size={s} class={c} />;
    case "shield":
      return <ShieldIcon size={s} class={c} />;
    case "network":
      return <NetworkIcon size={s} class={c} />;
    case "server":
      return <ServerIcon size={s} class={c} />;
    case "database":
      return <DatabaseIcon size={s} class={c} />;
    case "cpu":
      return <CpuIcon size={s} class={c} />;
    case "activity":
      return <ActivityIcon size={s} class={c} />;
    case "layers":
      return <LayersIcon size={s} class={c} />;
    case "zap":
      return <ZapIcon size={s} class={c} />;
    case "terminal":
    default:
      return <TerminalIcon size={s} class={c} />;
  }
}
