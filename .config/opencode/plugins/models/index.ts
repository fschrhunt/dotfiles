/**
 * models: keeps only the free models of OpenCode API (`opencode`) and OpenRouter in OpenCode's
 * model list. Every other provider, OpenCode Go included, is left alone. OpenCode's background
 * service picks up changes to this file on its own.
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

export default {
  id: "models",
  async setup(ctx: any) {
    await ctx.model.transform((editor: any) => {
      for (const [provider, free] of Object.entries(isFree))
        for (const model of [...editor.list(provider)]) if (!free(model)) editor.remove(provider, model.id);
    });
  },
};
