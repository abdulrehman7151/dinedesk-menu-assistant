import type { ToolSource } from "@tensorpass/aiconnect";
import { MENU, searchMenu } from "./menu";

/**
 * In-page tools for the AI Connect chat. The visitor's own AI model calls
 * these through the SDK's tool loop; menu data never leaves the page and
 * the restaurant pays nothing per answer.
 */
export const menuTools: ToolSource = {
  async listTools() {
    return [
      {
        name: "search_menu",
        description:
          "Search the DineDesk restaurant menu. Use before recommending any dish. Filter by words (dish, ingredient), a maximum price in PKR, and/or a tag: spicy, vegetarian, gluten-free, chef-special, kids.",
        inputSchema: {
          type: "object",
          properties: {
            query: { type: "string", description: "Words to match, e.g. 'chicken' or 'biryani'. Empty for all." },
            max_price_pkr: { type: "number", description: "Only dishes at or under this price in PKR." },
            tag: { type: "string", description: "One of: spicy, vegetarian, gluten-free, chef-special, kids." },
          },
          required: [],
        },
      },
      {
        name: "get_menu_item",
        description: "Get full details (price, calories, prep time, tags) for one dish by its id from search_menu results.",
        inputSchema: {
          type: "object",
          properties: {
            id: { type: "string", description: "Menu item id, e.g. 'chicken-karahi'." },
          },
          required: ["id"],
        },
      },
    ];
  },

  async callTool(name, args) {
    if (name === "search_menu") {
      const results = searchMenu(
        typeof args.query === "string" ? args.query : "",
        typeof args.max_price_pkr === "number" ? args.max_price_pkr : undefined,
        typeof args.tag === "string" ? args.tag : undefined,
      );
      if (results.length === 0) return "No dishes match. Suggest relaxing the filter.";
      return JSON.stringify(
        results.map(({ id, name: n, category, price, tags, prepMinutes }) => ({
          id, name: n, category, price_pkr: price, tags, prep_minutes: prepMinutes,
        })),
      );
    }
    if (name === "get_menu_item") {
      const item = MENU.find((m) => m.id === args.id);
      if (!item) throw new Error(`Unknown menu item id: ${String(args.id)}`);
      return JSON.stringify({ ...item, price_pkr: item.price });
    }
    throw new Error(`Unknown tool: ${name}`);
  },
};
