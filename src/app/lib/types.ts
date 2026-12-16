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