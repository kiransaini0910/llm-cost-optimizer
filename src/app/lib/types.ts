export type Provider = "openai" | "anthropic" | "google" | "mistral" | "deepseek" | "open-weight";
export type TaskType = "chat" | "classification" | "summarisation" | "code" | "rag" | "agentic";
export type QualityNeed = "frontier" | "good-enough" | "cheapest";
export type ModelClass = "flagship" | "mid" | "small";

export interface ModelInfo {
    id: string;
    provider: Provider;
    name: string;
    modelClass: ModelClass;
    inputPerMTok: number;
    outputPerMTok: number;
    cachedInputPerMTok?: number;
    batchMultiplies?: number;
    sourceUrl: string;
    checkedOn: string;
}

export interface WorkloadLine {
    id: string;
    label: string;
    modelId: string;
    requestsPerMonth: number;
    avgInputTokens: number;
    avgOutputTolens: number;
    task: TaskType;
    quality: QualityNeed;
    repeatedPerfixShare: number;
    batchableShare: number;
}
