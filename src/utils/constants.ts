import { File, Rank } from "@/types";

const Files: File[] = ["A", "B", "C", "D", "E", "F", "G", "H"] as const;
const Ranks: Rank[] = [1, 2, 3, 4, 5, 6, 7, 8] as const;

export { Files, Ranks };
