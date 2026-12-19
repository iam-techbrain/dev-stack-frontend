import type { StackId, StackKnowledge } from "@/types/architecture";

const KNOWLEDGE_LOADERS: Partial<
  Record<StackId, () => Promise<{ default: StackKnowledge }>>
> = {
  react: () => import("./react"),
  express: () => import("./express"),
  next: () => import("./next"),
  fastapi: () => import("./fastapi"),
  laravel: () => import("./laravel"),
  springboot: () => import("./springboot"),
  flutter: () => import("./flutter"),
  "vps-cicd": () => import("./vps-cicd"),
  "frontend-deploy": () => import("./frontend-deploy"),
};

export async function loadStackKnowledge(
  stackId: StackId
): Promise<StackKnowledge> {
  const loader = KNOWLEDGE_LOADERS[stackId];
  if (!loader) {
    throw new Error(`No knowledge module found for stack "${stackId}"`);
  }
  const mod = await loader();
  return mod.default;
}
