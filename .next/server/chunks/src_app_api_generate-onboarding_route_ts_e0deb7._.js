module.exports = {

"[project]/src/app/api/generate-onboarding/route.ts [app-route] (ecmascript)": (({ r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__ }) => (() => {
"use strict";

__turbopack_esm__({
    "POST": ()=>POST
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__commonjs__external__crypto__ = __turbopack_external_require__("crypto", true);
var __TURBOPACK__commonjs__external__fs__ = __turbopack_external_require__("fs", true);
var __TURBOPACK__commonjs__external__path__ = __turbopack_external_require__("path", true);
"__TURBOPACK__ecmascript__hoisting__location__";
;
;
;
;
// ── Dice product knowledge for the system prompt ──
const DICE_KNOWLEDGE = `
Dice is India's corporate spend orchestration platform. 500K+ employees, 150K+ vendors, $1.5B+ processed annually.

PRODUCTS:
1. Expense Management — Multi-layer approvals, AI OCR receipts, GPS mileage, corporate cards, fraud detection
2. Procurement (P2P) — Request-to-order, vendor portals, e-negotiation, 3/4-way matching, contract lifecycle
3. Accounts Payable — OCR invoice capture, Scanner Room AI, PayableGPT, maker-checker, ERP sync
4. Travel Management — Policy-compliant bookings (flights, hotels, buses), travel desk, corporate wallets, forex/visa
5. Bill Payments — BBPS auto-fetch/auto-pay utilities, subscriptions, Bharat Connect/Setu integration
6. Imprest Payments — UPI/QR petty cash, virtual cards, centralized wallets, advance ledgers

AI PRODUCTS:
- PayableGPT: AI-powered AP automation
- Scanner Room: Intelligent document intake with agent chain (categorize → extract → GL → TDS → 3-way match)

INTEGRATIONS: SAP, Oracle, Tally, Darwinbox, Keka, HDFC, ICICI, UPI/NPCI, Razorpay, Cleartrip

COMPLIANCE: SOC 2 Type II, ISO 27001, GST validation, maker-checker controls
`;
async function searchCompanyInfo(companyName) {
    try {
        // Use web search to find company information
        const searchQuery = `${companyName} company profile business industry`;
        const searchUrl = `https://duckduckgo.com/html/?q=${encodeURIComponent(searchQuery)}`;
        const response = await fetch(searchUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        });
        if (!response.ok) {
            throw new Error('Search failed');
        }
        const html = await response.text();
        // Extract basic information from search results
        // This is a simple extraction - in production you might want more sophisticated parsing
        const textContent = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
        // Return first 500 characters of relevant content
        return textContent.substring(0, 500);
    } catch (error) {
        console.error('Company search error:', error);
        return "";
    }
}
async function detectIndustryFromInfo(companyInfo, companyName) {
    const industryKeywords = {
        "Technology": [
            "software",
            "technology",
            "it",
            "saas",
            "fintech",
            "tech",
            "digital",
            "app",
            "platform",
            "infosys",
            "tcs",
            "wipro",
            "hcl",
            "tech mahindra"
        ],
        "Manufacturing": [
            "manufacturing",
            "production",
            "factory",
            "industrial",
            "machinery",
            "equipment"
        ],
        "FMCG & Retail": [
            "retail",
            "consumer",
            "fmcg",
            "shopping",
            "ecommerce",
            "store",
            "goods"
        ],
        "Healthcare": [
            "healthcare",
            "medical",
            "pharmaceutical",
            "hospital",
            "clinic",
            "health"
        ],
        "Banking & Finance": [
            "bank",
            "finance",
            "financial",
            "investment",
            "insurance",
            "loan"
        ],
        "Logistics & Supply Chain": [
            "logistics",
            "supply",
            "chain",
            "transportation",
            "shipping",
            "delivery"
        ],
        "E-Commerce": [
            "ecommerce",
            "online",
            "marketplace",
            "shopping",
            "digital commerce"
        ],
        "Real Estate & Construction": [
            "real estate",
            "construction",
            "property",
            "building",
            "infrastructure"
        ],
        "Education": [
            "education",
            "learning",
            "school",
            "university",
            "training",
            "edtech"
        ],
        "Energy & Utilities": [
            "energy",
            "power",
            "utilities",
            "electricity",
            "oil",
            "gas"
        ],
        "Hospitality": [
            "hospitality",
            "hotel",
            "restaurant",
            "tourism",
            "travel"
        ],
        "Pharma & Life Sciences": [
            "pharmaceutical",
            "biotechnology",
            "life sciences",
            "drug",
            "medicine"
        ],
        "Automotive": [
            "automotive",
            "car",
            "vehicle",
            "automobile",
            "transport"
        ],
        "Media & Entertainment": [
            "media",
            "entertainment",
            "broadcasting",
            "content",
            "publishing"
        ],
        "Telecom": [
            "telecom",
            "telecommunications",
            "network",
            "communication",
            "wireless"
        ]
    };
    const lowerInfo = (companyInfo + " " + companyName).toLowerCase();
    for (const [industry, keywords] of Object.entries(industryKeywords)){
        const matches = keywords.filter((keyword)=>lowerInfo.includes(keyword));
        if (matches.length >= 1) {
            return industry;
        }
    }
    return "General Business";
}
async function POST(req) {
    try {
        const body = await req.json();
        console.log("Request body:", body);
        const { name, company } = body;
        if (!name || !company) {
            console.log("Missing fields - name:", name, "company:", company);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Missing required fields",
                name,
                company
            }, {
                status: 400
            });
        }
        const id = (0, __TURBOPACK__commonjs__external__crypto__["randomUUID"])().slice(0, 12);
        let aiResult;
        let companyInfo = "";
        let detectedIndustry = "General Business";
        const apiKey = process.env.MISTRAL_API_KEY;
        console.log("API Key present:", !!apiKey, "Key length:", apiKey?.length);
        if (apiKey) {
            console.log("Using Mistral API...");
            // Search for company information first
            try {
                companyInfo = await searchCompanyInfo(company);
                detectedIndustry = await detectIndustryFromInfo(companyInfo, company) || "General Business";
                console.log("Company info:", companyInfo.substring(0, 100));
                console.log("Detected industry:", detectedIndustry);
            } catch (error) {
                console.warn("Company search failed, using fallback:", error);
            }
            aiResult = await generateWithMistral(apiKey, name, company, detectedIndustry, companyInfo);
            console.log("Mistral result received");
        } else {
            console.log("No API key, using fallback");
            aiResult = generateFallback(name, company, "General Business");
        }
        // Store the result
        const generated = {
            id,
            name,
            company,
            industry: detectedIndustry || "General Business",
            companyInfo,
            createdAt: new Date().toISOString(),
            ...aiResult
        };
        const dir = __TURBOPACK__commonjs__external__path__["default"].join(process.cwd(), "public", "generated");
        if (!__TURBOPACK__commonjs__external__fs__["default"].existsSync(dir)) __TURBOPACK__commonjs__external__fs__["default"].mkdirSync(dir, {
            recursive: true
        });
        __TURBOPACK__commonjs__external__fs__["default"].writeFileSync(__TURBOPACK__commonjs__external__path__["default"].join(dir, `${id}.json`), JSON.stringify(generated, null, 2));
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            id,
            success: true
        });
    } catch (error) {
        console.error("Generate onboarding error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to generate recommendations"
        }, {
            status: 500
        });
    }
}
async function generateWithMistral(apiKey, name, company, industry, companyInfo = "") {
    console.log("Entering generateWithMistral for:", company, industry);
    const systemPrompt = `You are Dice AI, a corporate spend management advisor. You know everything about Dice's products.

${DICE_KNOWLEDGE}

Generate a HIGHLY PERSONALIZED recommendation report for a specific company. Be specific to their industry. Use concrete numbers. Make it feel like a real consulting report, not generic marketing.

RESPOND WITH VALID JSON ONLY. No markdown, no code blocks. Just raw JSON matching this exact structure:
{
  "headline": "string (e.g. 'How Dice Will Transform [Company]'s Spend Management')",
  "summary": "string (2-3 sentences about why Dice is perfect for this company)",
  "recommendedProducts": [
    {
      "name": "string",
      "relevance": "HIGH or MEDIUM",
      "reason": "string (why this product is relevant for THIS specific company)",
      "impact": "string (e.g. 'Reduce invoice processing from 5 days to same-day')",
      "icon": "string (emoji)"
    }
  ],
  "impactMetrics": [
    {
      "metric": "string (e.g. 'Invoice Processing Time')",
      "before": "string (e.g. '5-7 days')",
      "after": "string (e.g. 'Same day')",
      "improvement": "string (e.g. '85% faster')"
    }
  ],
  "implementationPlan": [
    {
      "phase": "string (e.g. 'Phase 1: Quick Wins')",
      "weeks": "string (e.g. 'Weeks 1-4')",
      "description": "string",
      "modules": ["string"]
    }
  ],
  "roiEstimate": {
    "annualSavings": "string (e.g. '₹2.5 Cr+')",
    "paybackPeriod": "string (e.g. '3-4 months')",
    "efficiencyGain": "string (e.g. '60% reduction in manual work')"
  }
}`;
    const userPrompt = `Generate a personalized Dice recommendation report for:
- Contact: ${name}
- Company: ${company}
- Industry: ${industry}
- Company Research: ${companyInfo}

Be extremely specific to the ${industry} industry. Use the company research information to provide highly relevant and specific recommendations. Recommend 4-6 Dice products that are most relevant. Include specific impact metrics typical for ${industry} companies. Make the implementation plan realistic and phased.`;
    const res = await fetch("https://api.mistral.ai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: "mistral-small-latest",
            messages: [
                {
                    role: "system",
                    content: systemPrompt
                },
                {
                    role: "user",
                    content: userPrompt
                }
            ],
            temperature: 0.7,
            max_tokens: 2000,
            response_format: {
                type: "json_object"
            }
        })
    });
    console.log("Mistral API response status:", res.status);
    if (!res.ok) {
        const errorText = await res.text();
        console.error("Mistral API error:", res.status, errorText);
        throw new Error(`Mistral API error: ${res.status}`);
    }
    const data = await res.json();
    console.log("Mistral API response received, has choices:", !!data.choices);
    const content = data.choices?.[0]?.message?.content;
    if (!content) {
        console.error("No content in Mistral response");
        throw new Error("Empty response from Mistral");
    }
    console.log("Mistral content length:", content.length);
    return JSON.parse(content);
}
function generateFallback(name, company, industry) {
    const industryProducts = {
        Technology: [
            "Expense",
            "Procurement",
            "Accounts Payable",
            "Travel"
        ],
        Manufacturing: [
            "Procurement",
            "Accounts Payable",
            "Imprest Payments",
            "Bill Payments"
        ],
        "FMCG & Retail": [
            "Imprest Payments",
            "Bill Payments",
            "Expense",
            "Procurement"
        ],
        Healthcare: [
            "Imprest Payments",
            "Expense",
            "Procurement",
            "Accounts Payable"
        ],
        "Banking & Finance": [
            "Expense",
            "Accounts Payable",
            "Procurement",
            "Travel"
        ],
        Logistics: [
            "Expense",
            "Imprest Payments",
            "Bill Payments",
            "Accounts Payable"
        ],
        "E-Commerce": [
            "Accounts Payable",
            "Procurement",
            "Expense",
            "Bill Payments"
        ]
    };
    const products = industryProducts[industry] || [
        "Expense",
        "Procurement",
        "Accounts Payable",
        "Travel"
    ];
    return {
        headline: `How Dice Will Transform ${company}'s Spend Management`,
        summary: `Based on our analysis of the ${industry} sector, ${company} can achieve significant operational improvements by adopting Dice's unified spend platform. We recommend starting with ${products[0]} and ${products[1]} for maximum immediate impact.`,
        recommendedProducts: products.map((p, i)=>({
                name: p,
                relevance: i < 2 ? "HIGH" : "MEDIUM",
                reason: `Critical for ${industry} companies to automate ${p.toLowerCase()} workflows.`,
                impact: `Up to ${60 + i * 10}% reduction in manual processing time`,
                icon: [
                    "🧾",
                    "🏭",
                    "📄",
                    "✈️",
                    "⚡",
                    "📱"
                ][i] || "📊"
            })),
        impactMetrics: [
            {
                metric: "Invoice Processing",
                before: "5-7 days",
                after: "Same day",
                improvement: "85% faster"
            },
            {
                metric: "Procurement Cycle",
                before: "45 days",
                after: "3-5 days",
                improvement: "90% faster"
            },
            {
                metric: "Expense Reimbursement",
                before: "15 days",
                after: "2 days",
                improvement: "87% faster"
            },
            {
                metric: "Audit Readiness",
                before: "45 days",
                after: "Real-time",
                improvement: "Always ready"
            }
        ],
        implementationPlan: [
            {
                phase: "Phase 1: Quick Wins",
                weeks: "Weeks 1-4",
                description: `Deploy ${products[0]} and ${products[1]} with core ERP integration`,
                modules: [
                    products[0],
                    products[1]
                ]
            },
            {
                phase: "Phase 2: Scale",
                weeks: "Weeks 5-8",
                description: `Add ${products[2]} and configure advanced workflows`,
                modules: [
                    products[2]
                ]
            },
            {
                phase: "Phase 3: Full Platform",
                weeks: "Weeks 9-12",
                description: `Complete rollout with ${products[3]} and AI features`,
                modules: [
                    products[3],
                    "PayableGPT"
                ]
            }
        ],
        roiEstimate: {
            annualSavings: "₹1.5 Cr+",
            paybackPeriod: "4-5 months",
            efficiencyGain: "55% reduction in manual work"
        }
    };
}

})()),

};

//# sourceMappingURL=src_app_api_generate-onboarding_route_ts_e0deb7._.js.map