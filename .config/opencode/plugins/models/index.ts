/**
 * models: tidies OpenCode's model list. Keeps only the free models of OpenCode API (`opencode`) and
 * OpenRouter, and adds entries that always mean the newest model of a family, made to be
 * favorites. Everything else is left alone. OpenCode's background service picks up changes to this
 * file on its own.
 */

/**
 * Whether a model costs nothing to use. OpenRouter's routers (openrouter/auto and the like) list a
 * zero price but bill for the model they pick, so there only its free ids count.
 */
const isFree: Record<string, (model: any) => boolean> = {
  opencode: (model) =>
    model.cost?.length > 0 && model.cost.every((price: any) => price.input === 0 && price.output === 0),
  openrouter: (model) => model.id.endsWith(":free") || model.id === "openrouter/free",
};

/**
 * Families, by provider, that get an entry for their newest model: `openai/gpt-sol` is the newest
 * GPT Sol. Claude needs none, its `opus`, `sonnet`, `haiku` and `fable` already work this way.
 */
const families: Record<string, string[]> = {
  openai: ["gpt-astra", "gpt-sol", "gpt-terra", "gpt-luna"],
  "opencode-go": ["deepseek-flash", "muse-ember"],
  opencode: ["deepseek-flash-free", "muse-ember-free", "flint-free"],
  openrouter: ["intellect"],
};

const version = (model: any): string => model.id.match(/\d+(\.\d+)?/)?.[0] ?? "0";

/**
 * The highest version in `family`, then the latest release. Models the account can't use, betas and
 * faster, pricier tiers don't count.
 */
function newest(models: any[], family: string) {
  return models
    .filter((model) => model.enabled && model.status === "active" && model.family === family)
    .filter((model) => !/-(ultra)?fast$/.test(model.id))
    .sort((a, b) => version(b).localeCompare(version(a), "en", { numeric: true }) || b.time.released - a.time.released)[0];
}

export default {
  id: "models",
  async setup(ctx: any) {
    await ctx.model.transform((editor: any) => {
      for (const [provider, free] of Object.entries(isFree))
        for (const model of [...editor.list(provider)]) if (!free(model)) editor.remove(provider, model.id);

      for (const [provider, names] of Object.entries(families)) {
        const models = [...editor.list(provider)];
        for (const family of names) {
          const model = newest(models, family);
          if (!model || editor.get(provider, family)) continue;
          // Its own name, because Desktop merges models that share one and may then star the numbered model.
          editor.update(provider, family, (entry: any) =>
            Object.assign(entry, structuredClone(model), {
              modelID: model.modelID ?? model.id,
              name: `${model.name} (latest)`,
            }),
          );
        }
      }
    });
  },
};
