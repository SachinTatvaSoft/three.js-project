export type Link = [number, number];

export type Points = [number, number, number][];

export type TechNode = {
  id: number;
  label: string;
};

export type Developer = {
  id: string;
  name: string;
  techNodeIds: number[];
};

export interface DevelopersPanelProps {
  developers: Developer[];
  selectedId?: string | null;
  onSelect: (id: string | null) => void;
}

export type JsonStructureInputProps = {
  onLoad: (data: { points?: Points; links?: [number, number][] }) => void;
  onReset: () => void;
};
