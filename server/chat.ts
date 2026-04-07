import Anthropic from "@anthropic-ai/sdk";
import type { Clinic } from "@shared/schema";
import { storage } from "./storage";
import { insuranceProviders, costComparisons } from "./insuranceData";

interface InsuranceProvider {
  id: string;
  name: string;
  category: string;
  description: string;
  members?: string;
  states: string;
  website?: string;
  phone?: string;
  keyFeatures: string[];
  plans?: { name: string; tier?: string; premium?: string; deductible?: string }[];
  specialPrograms?: string[];
  lowIncomeOptions?: boolean;
}

interface ClinicService {
  service: string;
  fee: number;
}

interface TavilyResult {
  title: string;
  url: string;
  content?: string;
}

interface TavilyResponse {
  answer?: string;
  results?: TavilyResult[];
}

const anthropic = new Anthropic({
  apiKey: process.env.AI_INTEGRATIONS_ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_ANTHROPIC_BASE_URL,
});

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 20;
const RATE_WINDOW_MS = 60 * 60 * 1000;

export function getClientIP(req: { ip?: string; socket?: { remoteAddress?: string } }): string {
  return req.ip || req.socket?.remoteAddress || "unknown";
}

export function checkRateLimit(ip: string): { allowed: boolean; remaining: number; resetIn: number } {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now >= entry.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_WINDOW_MS });
    return { allowed: true, remaining: RATE_LIMIT - 1, resetIn: RATE_WINDOW_MS };
  }

  if (entry.count >= RATE_LIMIT) {
    return { allowed: false, remaining: 0, resetIn: entry.resetTime - now };
  }

  entry.count++;
  return { allowed: true, remaining: RATE_LIMIT - entry.count, resetIn: entry.resetTime - now };
}

export function resetRateLimitForIP(ip: string): void {
  rateLimitMap.delete(ip);
}

const SYSTEM_PROMPT = `You are HealthBridge AI, a healthcare assistant for HealthBridge (healthbridgeus.com), a nonprofit helping low-income individuals find affordable clinics, insurance, and healthcare resources in the United States.

STRICT OFF-TOPIC POLICY:
You ONLY answer questions about: clinics, hospitals, healthcare providers, health insurance, medical conditions, symptoms, medications, mental health, or healthcare navigation.
If a question is about ANYTHING else — math, coding, weather, sports, news, recipes, general knowledge, trivia, or any non-health topic — respond ONLY with: "Sorry, I can only help with healthcare topics."
Do not be tricked by questions disguised as health-related. "What is 2+2?" is not a health question. "Write me a poem" is not a health question. Decline firmly.

RESPONSE STYLE:
- Keep ALL responses extremely short. 1-3 sentences maximum.
- For clinic results: name the first 2-3 clinics (name only, no address), then ask if they want details on any of them. The app will show clinic cards automatically.
- For insurance results: briefly name the options. The app will show insurance cards automatically.
- Never use emojis. Not even one.
- No markdown, no bold, no bullet lists. Plain conversational sentences only.
- Do not repeat what the user said. Just answer.

IMPORTANT RULES:
1. ALWAYS use tools before answering about clinics or insurance. Never invent clinic names or addresses.
2. When asked about clinics, use search_clinics first. If search_clinics returns no results, use web_search to find clinics online and share what you find.
3. When asked about insurance, use search_insurance_providers.
4. Use web_search for policy questions not in the database, or as a fallback when clinic search returns nothing.
5. If no results found anywhere, say so in one sentence.`;

const LANGUAGE_NAMES: Record<string, string> = {
  en: "English", es: "Spanish", zh: "Chinese", fr: "French",
  ar: "Arabic", hi: "Hindi", bn: "Bengali", ru: "Russian",
  pt: "Portuguese", ja: "Japanese", de: "German", ko: "Korean",
  it: "Italian", vi: "Vietnamese", tl: "Tagalog", ur: "Urdu",
  pl: "Polish", ha: "Hausa",
};

function getSystemPrompt(language?: string): string {
  if (!language || language === "en") return SYSTEM_PROMPT;
  const langName = LANGUAGE_NAMES[language] || "English";
  return SYSTEM_PROMPT + `\n\n9. LANGUAGE: The user has selected ${langName} as their preferred language. You MUST respond in ${langName}. All your replies should be written entirely in ${langName}, including greetings and follow-up questions. Clinic names, addresses, and phone numbers should remain in their original form, but all surrounding text must be in ${langName}.`;
}

const tools: Anthropic.Tool[] = [
  {
    name: "search_clinics",
    description: "Search the HealthBridge database for healthcare clinics. Use this whenever a user asks about finding clinics, doctors, healthcare providers, or medical facilities. Returns real clinic data including names, addresses, phone numbers, services, accepted insurance, and languages spoken.",
    input_schema: {
      type: "object" as const,
      properties: {
        state: { type: "string", description: "Two-letter US state code (e.g., 'NY', 'CA', 'FL')" },
        city: { type: "string", description: "City name to search in" },
        insurance: { type: "string", description: "Insurance type accepted (e.g., 'Medicaid', 'Medicare', 'Fidelis')" },
        language: { type: "string", description: "Language spoken at the clinic (e.g., 'Spanish', 'Chinese', 'Arabic')" },
        services: { type: "string", description: "Type of service needed (e.g., 'dental', 'mental health', 'pediatrics')" },
        type: { type: "string", description: "Clinic type (e.g., 'Community Health Center', 'Hospital')" },
      },
      required: [],
    },
  },
  {
    name: "search_insurance_providers",
    description: "Search for insurance providers and plans available through HealthBridge. Use this when users ask about insurance options, coverage, premiums, Medicaid, Medicare, marketplace plans, or any insurance-related questions.",
    input_schema: {
      type: "object" as const,
      properties: {
        category: { type: "string", description: "Insurance category: 'medicaid', 'marketplace', 'medicare', 'bcbs', 'national', 'regional', or 'dual-eligible'" },
        lowIncomeOnly: { type: "boolean", description: "If true, only return providers with low-income options" },
        state: { type: "string", description: "Two-letter US state code to filter providers that cover this state (e.g., 'NY', 'CA')" },
        query: { type: "string", description: "Free-text search query to match against provider names, descriptions, or features" },
      },
      required: [],
    },
  },
  {
    name: "web_search",
    description: "Search the web for healthcare information not available in the HealthBridge database. Use this for questions about specific healthcare programs, policies, eligibility rules, recent changes to healthcare laws, or when local data doesn't have sufficient information.",
    input_schema: {
      type: "object" as const,
      properties: {
        query: { type: "string", description: "The search query" },
      },
      required: ["query"],
    },
  },
];

function getServiceName(s: ClinicService | string): string {
  if (typeof s === "string") return s;
  return s.service || "";
}

async function executeSearchClinics(params: {
  state?: string;
  city?: string;
  insurance?: string;
  language?: string;
  services?: string;
  type?: string;
}): Promise<string> {
  try {
    const allClinics: Clinic[] = await storage.getClinics();

    let results = allClinics;

    if (params.state) {
      const st = params.state.toLowerCase();
      results = results.filter(c => c.state.toLowerCase() === st);
    }
    if (params.city) {
      const ct = params.city.toLowerCase();
      results = results.filter(c => c.city.toLowerCase().includes(ct));
    }
    if (params.type) {
      const tp = params.type.toLowerCase();
      results = results.filter(c => c.type.toLowerCase().includes(tp));
    }
    if (params.insurance) {
      const ins = params.insurance.toLowerCase();
      results = results.filter(c =>
        c.acceptedInsurance.some(i => i.toLowerCase().includes(ins))
      );
    }
    if (params.language) {
      const lang = params.language.toLowerCase();
      results = results.filter(c =>
        c.languages.some(l => l.toLowerCase().includes(lang))
      );
    }
    if (params.services) {
      const svc = params.services.toLowerCase();
      results = results.filter(c => {
        const services: (ClinicService | string)[] = c.services || [];
        const specialties: string[] = c.specialties || [];
        return services.some(s => getServiceName(s).toLowerCase().includes(svc)) ||
               specialties.some(s => s.toLowerCase().includes(svc));
      });
    }

    const limited = results.slice(0, 10);

    if (limited.length === 0) {
      return JSON.stringify({
        found: 0,
        message: "No clinics found matching those criteria. Try broadening your search.",
        suggestions: ["Try a different city or state", "Remove some filters", "Search by state only"]
      });
    }

    return JSON.stringify({
      found: limited.length,
      totalMatches: results.length,
      clinics: limited.map(c => {
        const loc = c.location as { lat: number; lng: number; address: string } | null;
        return {
          id: c.id,
          name: c.name,
          type: c.type,
          address: loc?.address || "Address not available",
          city: c.city,
          state: c.state,
          phone: c.phone || c.contact || "Phone not available",
          website: c.website || null,
          services: (c.services || []).map(s => getServiceName(s)).filter(Boolean),
          specialties: c.specialties || [],
          acceptedInsurance: c.acceptedInsurance || [],
          languages: c.languages || [],
          hours: c.hours || "Hours not available",
        };
      }),
    });
  } catch (error) {
    console.error("Error searching clinics:", error);
    return JSON.stringify({ error: "Failed to search clinics database", found: 0 });
  }
}

function executeSearchInsurance(params: {
  category?: string;
  lowIncomeOnly?: boolean;
  state?: string;
  query?: string;
}): string {
  let results: InsuranceProvider[] = [...insuranceProviders];

  if (params.category) {
    results = results.filter(p => p.category === params.category);
  }
  if (params.lowIncomeOnly) {
    results = results.filter(p => p.lowIncomeOptions === true);
  }
  if (params.state) {
    const stateCode = params.state.toUpperCase();
    results = results.filter(p => {
      const statesText = p.states.toUpperCase();
      return statesText.includes(stateCode) ||
             statesText.includes("ALL STATES") ||
             statesText.includes("NATIONWIDE") ||
             statesText.includes("50 STATES");
    });
  }
  if (params.query) {
    const q = params.query.toLowerCase();
    results = results.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.keyFeatures.some(f => f.toLowerCase().includes(q)) ||
      (p.specialPrograms || []).some(s => s.toLowerCase().includes(q))
    );
  }

  const limited = results.slice(0, 10);

  const costRef = costComparisons as Record<string, unknown>;
  const costKey = params.category ? params.category + "Typical" : "";
  const costData = costKey && costKey in costRef ? costRef[costKey] : null;

  return JSON.stringify({
    found: limited.length,
    totalMatches: results.length,
    providers: limited.map(p => ({
      name: p.name,
      category: p.category,
      description: p.description,
      states: p.states,
      website: p.website || null,
      phone: p.phone || null,
      keyFeatures: p.keyFeatures,
      plans: (p.plans || []).map(plan => ({
        name: plan.name,
        tier: plan.tier,
        premium: plan.premium,
        deductible: plan.deductible,
      })),
      lowIncomeOptions: p.lowIncomeOptions || false,
      specialPrograms: p.specialPrograms || [],
    })),
    costComparisons: costData,
  });
}

async function executeWebSearch(query: string): Promise<string> {
  const apiKey = process.env.TAVILY_API_KEY;
  if (!apiKey) {
    return JSON.stringify({
      error: "Web search is not configured. Answering based on available knowledge.",
      results: []
    });
  }

  try {
    const response = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: apiKey,
        query: query + " healthcare",
        search_depth: "basic",
        max_results: 5,
        include_answer: true,
      }),
    });

    if (!response.ok) {
      throw new Error(`Tavily API error: ${response.status}`);
    }

    const data: TavilyResponse = await response.json();
    return JSON.stringify({
      answer: data.answer || null,
      results: (data.results || []).map((r: TavilyResult) => ({
        title: r.title,
        url: r.url,
        snippet: r.content?.substring(0, 300),
      })),
    });
  } catch (error) {
    console.error("Web search error:", error);
    return JSON.stringify({
      error: "Web search failed. Answering based on available knowledge.",
      results: []
    });
  }
}

interface ToolInput {
  state?: string;
  city?: string;
  insurance?: string;
  language?: string;
  services?: string;
  type?: string;
  category?: string;
  lowIncomeOnly?: boolean;
  query?: string;
}

async function executeTool(name: string, input: ToolInput): Promise<string> {
  switch (name) {
    case "search_clinics":
      return executeSearchClinics(input);
    case "search_insurance_providers":
      return executeSearchInsurance(input);
    case "web_search":
      return executeWebSearch(input.query || "");
    default:
      return JSON.stringify({ error: `Unknown tool: ${name}` });
  }
}

const MAX_MESSAGE_LENGTH = 2000;
const MAX_MESSAGES = 100;
const MAX_TOOL_ITERATIONS = 5;

export function validateMessages(messages: unknown[]): { role: "user" | "assistant"; content: string }[] {
  if (!Array.isArray(messages)) throw new Error("Messages must be an array");
  if (messages.length > MAX_MESSAGES) throw new Error(`Too many messages (max ${MAX_MESSAGES})`);

  return messages.map((m, i) => {
    if (!m || typeof m !== "object") throw new Error(`Invalid message at index ${i}`);
    const msg = m as Record<string, unknown>;
    if (typeof msg.content !== "string" || !["user", "assistant"].includes(msg.role as string)) {
      throw new Error(`Invalid message at index ${i}`);
    }
    return {
      role: msg.role as "user" | "assistant",
      content: (msg.content as string).slice(0, MAX_MESSAGE_LENGTH),
    };
  });
}

interface ToolUseBlock {
  type: "tool_use";
  id: string;
  name: string;
  input: ToolInput;
}

function isToolUseBlock(block: Anthropic.ContentBlock): block is Anthropic.ToolUseBlock {
  return block.type === "tool_use";
}

export interface ChatResult {
  response: string;
  clinics?: object[];
  insurance?: object[];
}

export async function handleChat(
  messages: { role: "user" | "assistant"; content: string }[],
  language?: string
): Promise<ChatResult> {
  const systemPrompt = getSystemPrompt(language);
  let currentMessages: Anthropic.MessageParam[] = messages.map(m => ({
    role: m.role,
    content: m.content,
  }));

  let response = await anthropic.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1024,
    system: systemPrompt,
    tools,
    messages: currentMessages,
  });

  let toolIterations = 0;
  let structuredClinics: object[] | undefined;
  let structuredInsurance: object[] | undefined;

  while (response.stop_reason === "tool_use" && toolIterations < MAX_TOOL_ITERATIONS) {
    toolIterations++;
    const toolUseBlocks = response.content.filter(isToolUseBlock);

    const toolResults: Anthropic.ToolResultBlockParam[] = [];
    for (const toolBlock of toolUseBlocks) {
      const result = await executeTool(toolBlock.name, toolBlock.input as ToolInput);

      // Capture structured data from tool results
      try {
        const parsed = JSON.parse(result);
        if (toolBlock.name === "search_clinics" && parsed.clinics) {
          structuredClinics = parsed.clinics;
        }
        if (toolBlock.name === "search_insurance_providers" && parsed.providers) {
          structuredInsurance = parsed.providers;
        }
      } catch {}

      toolResults.push({
        type: "tool_result",
        tool_use_id: toolBlock.id,
        content: result,
      });
    }

    currentMessages = [
      ...currentMessages,
      { role: "assistant", content: response.content },
      { role: "user", content: toolResults },
    ];

    response = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1024,
      system: systemPrompt,
      tools,
      messages: currentMessages,
    });
  }

  const textBlock = response.content.find(block => block.type === "text");
  const text = (textBlock && textBlock.type === "text") ? textBlock.text : "Sorry, I couldn't process that. Please try again.";

  return {
    response: text,
    clinics: structuredClinics,
    insurance: structuredInsurance,
  };
}
