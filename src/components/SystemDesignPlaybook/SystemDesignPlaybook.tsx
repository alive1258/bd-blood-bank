"use client";

import React, { useState, useMemo } from "react";
import {
  Network,
  Database,
  Layers,
  Zap,
  RefreshCw,
  Mail,
  Search,
  Maximize,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Cloud,
  ArrowRight,
  SlidersHorizontal,
} from "lucide-react";

interface Topic {
  id: number;
  title: string;
  description: string;
  isLive: boolean;
}

interface Section {
  title: string;
  icon: React.ReactNode;
  topics: Topic[];
}

const SystemDesignPlaybook = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Production-grade dataset explicitly isolating Caching, Scaling, Search, Security, and Reliability
  const playbookData: Section[] = useMemo(
    () => [
      {
        title: "1. Foundations & Protocols",
        icon: <Network size={18} className="text-sky-400" />,
        topics: [
          {
            id: 1,
            title: "TCP vs UDP",
            description: "When each protocol actually fits.",
            isLive: true,
          },
          {
            id: 2,
            title: "HTTP/2 and HTTP/3",
            description: "What changed and why it matters for your design.",
            isLive: true,
          },
          {
            id: 3,
            title: "REST, RPC, gRPC, GraphQL",
            description: "Picking the right API style for the job.",
            isLive: true,
          },
          {
            id: 4,
            title: "Latency, throughput, bandwidth",
            description: "What each really means and how they relate.",
            isLive: true,
          },
          {
            id: 5,
            title: "Synchronous vs asynchronous",
            description: "When to break a call into async and what it costs.",
            isLive: true,
          },
          {
            id: 71,
            title: "DNS: how the internet finds anything",
            description:
              "Resolution path, caching layers, TTL, propagation, and where it bites.",
            isLive: true,
          },
          {
            id: 74,
            title: "WebSockets vs Server-Sent Events vs long polling",
            description:
              "Three ways to push data to a client, and which one you actually want.",
            isLive: true,
          },
        ],
      },
      {
        title: "2. Database Engineering",
        icon: <Database size={18} className="text-emerald-400" />,
        topics: [
          {
            id: 6,
            title: "SQL vs NoSQL",
            description: "How to actually choose, not by buzzword.",
            isLive: true,
          },
          {
            id: 7,
            title: "ACID vs BASE",
            description: "What each set of guarantees actually means.",
            isLive: true,
          },
          {
            id: 8,
            title: "Normalization vs denormalization",
            description: "When to break the rules on purpose.",
            isLive: true,
          },
          {
            id: 9,
            title: "B-tree vs LSM tree",
            description: "Why your database picks one over the other.",
            isLive: true,
          },
          {
            id: 10,
            title: "Indexes that help, indexes that hurt",
            description: "When to add, when to skip, how to read EXPLAIN.",
            isLive: true,
          },
          {
            id: 11,
            title: "Read replicas",
            description: "What they fix, what they don't, replication lag.",
            isLive: true,
          },
          {
            id: 13,
            title: "Schema migrations with zero downtime",
            description: "Expand and contract, dual writes, backfills.",
            isLive: true,
          },
          {
            id: 14,
            title: "OLTP vs OLAP",
            description: "Why the same data is laid out differently in each.",
            isLive: true,
          },
          {
            id: 15,
            title: "Time-series databases",
            description: "When you need one and what you give up.",
            isLive: true,
          },
          {
            id: 72,
            title: "Transactions and isolation levels",
            description:
              "Read committed, repeatable read, serializable, snapshot: what each protects against.",
            isLive: true,
          },
          {
            id: 73,
            title: "Optimistic vs pessimistic locking",
            description:
              "When to lock the row, when to bet that nobody else will, and how to detect the bet you lost.",
            isLive: true,
          },
          {
            id: 76,
            title: "Change Data Capture (CDC)",
            description:
              "Stream every change out of your database without dual writes.",
            isLive: true,
          },
          {
            id: 80,
            title: "Materialized views",
            description:
              "A view that's actually a table, refreshed on a schedule or by trigger.",
            isLive: true,
          },
        ],
      },
      {
        title: "3. Consistency & Distribution",
        icon: <Layers size={18} className="text-purple-400" />,
        topics: [
          {
            id: 16,
            title: "CAP theorem",
            description: "What it actually says vs the simplified version.",
            isLive: true,
          },
          {
            id: 17,
            title: "Strong, eventual, causal consistency",
            description: "What each model promises and where each breaks.",
            isLive: true,
          },
          {
            id: 18,
            title: "Consensus: Raft and Paxos in plain English",
            description:
              "Why we need them and how leader-follower really works.",
            isLive: true,
          },
          {
            id: 19,
            title: "Leader election",
            description: "When, how, and what happens during a partition.",
            isLive: true,
          },
          {
            id: 20,
            title: "Two-phase commit vs sagas",
            description:
              "Picking the right pattern for cross-service transactions.",
            isLive: true,
          },
          {
            id: 21,
            title: "Idempotency",
            description: "Why every retryable operation needs it.",
            isLive: true,
          },
          {
            id: 22,
            title: "Time, clocks, and ordering",
            description: "NTP, logical clocks, vector clocks.",
            isLive: true,
          },
          {
            id: 79,
            title: "Quorum reads and writes (R + W > N)",
            description:
              "Tunable consistency the Dynamo way: pick how strict you want to be, per query.",
            isLive: true,
          },
        ],
      },
      {
        title: "4. Caching Layers",
        icon: <Zap size={18} className="text-amber-400" />,
        topics: [
          {
            id: 23,
            title: "Why cache and what to cache",
            description: "Picking the right things to cache dynamically.",
            isLive: true,
          },
          {
            id: 24,
            title: "Cache strategies",
            description:
              "Aside, through, back, around. When each one fits your architecture.",
            isLive: true,
          },
          {
            id: 25,
            title: "Cache eviction",
            description:
              "LRU, LFU, TTL, ARC algorithms and what each system cost calculation demands.",
            isLive: true,
          },
          {
            id: 26,
            title: "Cache invalidation",
            description:
              "The hardest distributed problem. Production patterns that actually work.",
            isLive: true,
          },
          {
            id: 27,
            title: "CDN Systems",
            description:
              "When you actually need one and how edge distribution differs from your app cache memory nodes.",
            isLive: true,
          },
        ],
      },
      {
        title: "5. Load Balancing & Traffic",
        icon: <RefreshCw size={18} className="text-blue-400" />,
        topics: [
          {
            id: 28,
            title: "Load balancer: why, how, when",
            description: "What problem a load balancer really solves.",
            isLive: true,
          },
          {
            id: 29,
            title: "L4 vs L7 load balancing",
            description: "Network-layer vs application-layer trade-offs.",
            isLive: true,
          },
          {
            id: 30,
            title: "Load balancing algorithms",
            description: "Round robin, least connections, consistent hash.",
            isLive: true,
          },
          {
            id: 31,
            title: "Sticky sessions",
            description: "When you need them, what they cost.",
            isLive: true,
          },
          {
            id: 75,
            title: "API Gateway (vs load balancer vs reverse proxy)",
            description:
              "What an API Gateway adds on top of a load balancer, and when you actually need one.",
            isLive: true,
          },
        ],
      },
      {
        title: "6. Messaging & Events",
        icon: <Mail size={18} className="text-indigo-400" />,
        topics: [
          {
            id: 32,
            title: "Why use a message queue",
            description: "When async beats sync.",
            isLive: true,
          },
          {
            id: 33,
            title: "Kafka vs RabbitMQ vs SQS",
            description: "What fits when.",
            isLive: true,
          },
          {
            id: 34,
            title: "At-most-once vs at-least-once vs exactly-once",
            description: "What each actually guarantees in practice.",
            isLive: true,
          },
          {
            id: 35,
            title: "Pub/sub vs point-to-point queue",
            description: "Fan-out vs work-distribution.",
            isLive: true,
          },
          {
            id: 36,
            title: "Event sourcing vs state-based persistence",
            description: "When the event log is the source of truth.",
            isLive: true,
          },
          {
            id: 81,
            title: "Batch vs stream processing (Lambda vs Kappa)",
            description:
              "Two ways to compute the same number, and the architecture that picks both.",
            isLive: true,
          },
        ],
      },
      {
        title: "7. Search & Indexing",
        icon: <Search size={18} className="text-orange-400" />,
        topics: [
          {
            id: 37,
            title: "Search at scale: inverted indexes",
            description:
              "How full-text analytics text indexing actually works under heavy load.",
            isLive: true,
          },
          {
            id: 38,
            title: "Elasticsearch vs OpenSearch vs Solr",
            description:
              "When each fits, document fuzzy tracking schemas, and the licensing story.",
            isLive: true,
          },
        ],
      },
      {
        title: "8. Infrastructure Scaling",
        icon: <Maximize size={18} className="text-teal-400" />,
        topics: [
          {
            id: 12,
            title: "Sharding strategies",
            description:
              "Range, hash, directory partitioning, and horizontal growth parameters.",
            isLive: true,
          },
          {
            id: 39,
            title: "Horizontal vs vertical scaling",
            description:
              "Trade-offs, cloud compute resize limitations, and where each breaks down.",
            isLive: true,
          },
          {
            id: 40,
            title: "Stateless vs stateful services",
            description:
              "Why stateless is easier to scale out, and when your system layout cannot be.",
            isLive: true,
          },
          {
            id: 41,
            title: "Microservices vs monolith",
            description:
              "When to split logically, and when staying single-unit minimizes data operations.",
            isLive: true,
          },
          {
            id: 42,
            title: "Connection pooling",
            description:
              "Why and how, plus the runtime socket failure mode no one talks about.",
            isLive: true,
          },
          {
            id: 43,
            title: "Multi-region deployments",
            description:
              "Latency constraints, write synchronization strategies, and collision resolution maps.",
            isLive: true,
          },
          {
            id: 44,
            title: "Hot, warm, cold storage tiers",
            description:
              "What logs go where, index storage lifecycles, and what each tier costs.",
            isLive: true,
          },
        ],
      },
      {
        title: "9. System Reliability",
        icon: <ShieldAlert size={18} className="text-rose-400" />,
        topics: [
          {
            id: 45,
            title: "Circuit breaker",
            description:
              "When it fires, when it doesn't, and managing the half-open proxy routing state.",
            isLive: true,
          },
          {
            id: 46,
            title: "Retry with exponential backoff and jitter",
            description:
              "Why random jitter matrices matter more than strict step backoffs.",
            isLive: true,
          },
          {
            id: 47,
            title: "Bulkheads and rate limiting boundaries",
            description:
              "Isolating processing errors and capping runtime thread loads.",
            isLive: true,
          },
          {
            id: 48,
            title: "Graceful degradation",
            description:
              "Failing matching layout parts partially rather than losing total application state.",
            isLive: true,
          },
          {
            id: 49,
            title: "Replication vs backup matrices",
            description:
              "They are not the same, and confusing execution states costs you critical data.",
            isLive: true,
          },
          {
            id: 50,
            title: "Disaster recovery: RTO vs RPO",
            description:
              "What infrastructure downtime promises you can keep and what you can't.",
            isLive: true,
          },
          {
            id: 78,
            title: "Backpressure and flow control",
            description:
              "What a slow consumer should do to a fast producer that doesn't take 'no' for an answer.",
            isLive: true,
          },
        ],
      },
      {
        title: "10. Security Layer Matrix",
        icon: <ShieldCheck size={18} className="text-green-400" />,
        topics: [
          {
            id: 51,
            title: "Authentication vs authorization vectors",
            description:
              "Two different identity problems, often dangerously conflated.",
            isLive: true,
          },
          {
            id: 52,
            title: "JWT vs session cookies parameters",
            description:
              "When to pick stateless token payloads vs secure stateful server memory pools.",
            isLive: true,
          },
          {
            id: 53,
            title: "Rate limiting strategies",
            description:
              "Token bucket, leaky bucket, fixed window, sliding window configurations.",
            isLive: true,
          },
          {
            id: 54,
            title: "API key vs OAuth vs mTLS structures",
            description:
              "When each distinct application authorization style fits microservices mesh networks.",
            isLive: true,
          },
          {
            id: 55,
            title: "Secrets management infrastructure",
            description:
              "HashiCorp Vault, cloud KMS systems, env scopes, and what not to leak.",
            isLive: true,
          },
        ],
      },
      {
        title: "11. Operational & Telemetry",
        icon: <Sliders size={18} className="text-fuchsia-400" />,
        topics: [
          {
            id: 56,
            title: "Observability: metrics, logs, traces",
            description: "What each is for and how they fit together.",
            isLive: true,
          },
          {
            id: 57,
            title: "Health checks: liveness vs readiness vs startup",
            description: "What each one really signals.",
            isLive: true,
          },
          {
            id: 58,
            title: "Pagination: offset vs cursor vs seek",
            description: "Picking the right one for the data shape.",
            isLive: true,
          },
          {
            id: 59,
            title: "Service discovery: DNS vs registry vs sidecar",
            description: "Trade-offs across the three approaches.",
            isLive: true,
          },
          {
            id: 60,
            title: "API versioning strategies",
            description: "URL, header, content negotiation, gradual rollout.",
            isLive: true,
          },
          {
            id: 77,
            title: "SLI, SLO, SLA, and error budgets",
            description:
              "The language reliability engineers use to argue about how broken is too broken.",
            isLive: true,
          },
          {
            id: 82,
            title:
              "Feature flags, canary, blue-green: the three deployment safety patterns",
            description: "Ship the code without shipping the risk.",
            isLive: true,
          },
        ],
      },
      {
        title: "12. Cloud Providers Matrix",
        icon: <Cloud size={18} className="text-cyan-400" />,
        topics: [
          {
            id: 61,
            title: "Compute: EC2 vs Compute Engine vs Azure VM",
            description: "Pricing models, instance families, network egress.",
            isLive: true,
          },
          {
            id: 62,
            title: "Object storage: S3 vs GCS vs Azure Blob",
            description: "Consistency, durability, lifecycle, cost models.",
            isLive: true,
          },
          {
            id: 63,
            title: "Managed SQL: RDS vs Cloud SQL vs Azure SQL",
            description: "Engine support, HA, backup, failover.",
            isLive: true,
          },
          {
            id: 64,
            title: "Serverless: Lambda vs Cloud Functions vs Azure Functions",
            description: "Cold starts, limits, pricing.",
            isLive: true,
          },
          {
            id: 65,
            title: "Managed Kubernetes: EKS vs GKE vs AKS",
            description: "Control plane, upgrade story, networking.",
            isLive: true,
          },
          {
            id: 66,
            title: "Managed messaging: SQS/SNS vs Pub/Sub vs Service Bus",
            description: "Throughput, semantics, ordering.",
            isLive: true,
          },
          {
            id: 67,
            title: "Data warehouses: Redshift vs BigQuery vs Synapse",
            description: "Storage model, pricing, concurrency.",
            isLive: true,
          },
          {
            id: 68,
            title: "CDN: CloudFront vs Cloud CDN vs Azure Front Door",
            description: "PoP coverage, edge functions, pricing.",
            isLive: true,
          },
          {
            id: 69,
            title: "IAM: AWS IAM vs GCP IAM vs Azure AD",
            description: "Permission models compared.",
            isLive: true,
          },
          {
            id: 70,
            title:
              "Observability: CloudWatch vs Cloud Monitoring vs Azure Monitor",
            description: "What each catches and where they fall short.",
            isLive: true,
          },
        ],
      },
    ],
    [],
  );

  const filteredData = useMemo(() => {
    return playbookData
      .filter(
        (section) =>
          selectedCategory === "all" || section.title === selectedCategory,
      )
      .map((section) => {
        const filteredTopics = section.topics.filter(
          (topic) =>
            topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            topic.description.toLowerCase().includes(searchQuery.toLowerCase()),
        );
        return { ...section, topics: filteredTopics };
      })
      .filter((section) => section.topics.length > 0);
  }, [searchQuery, selectedCategory, playbookData]);

  const totalVisibleCount = useMemo(() => {
    return filteredData.reduce((acc, curr) => acc + curr.topics.length, 0);
  }, [filteredData]);

  return (
    <div className="w-full">
      {/* Global Meta-Header Summary */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between border-b border-slate-800/60 pb-5 gap-4 w-full">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-100">
            System Design Playbook
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Deep architectural vectors, state caching storage, search indexes,
            and reliability layers tracked.
          </p>
        </div>
        <div className="bg-[#151c2c] border border-slate-800 px-3 py-1.5 rounded-lg flex items-center gap-2 font-mono text-xs text-slate-300 w-fit self-end md:self-auto">
          <span className="text-emerald-400 font-extrabold">
            {totalVisibleCount}
          </span>
          <span className="text-slate-500">Matches Visible</span>
        </div>
      </div>

      {/* Control Panel Layer */}
      <div className="space-y-5 mb-10 w-full block">
        {/* Search Input Vector */}
        <div className="relative w-full group">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500 group-focus-within:text-emerald-400 transition-colors">
            <Search size={16} />
          </span>
          <input
            type="text"
            placeholder="Search core architectural node maps (Scaling, Search, Caching, Security...)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#151c2c] border border-slate-800 text-slate-200 placeholder-slate-500 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-slate-700 focus:ring-1 focus:ring-slate-700 transition-all"
          />
        </div>

        {/* Categories Dynamic Filters Array */}
        <div className="w-full">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-mono mb-2.5 font-bold uppercase tracking-wider">
            <SlidersHorizontal size={12} className="text-slate-500" />
            <span>Filter Layer Matrix</span>
          </div>

          <div className="flex flex-wrap gap-2 max-w-full">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer border ${
                selectedCategory === "all"
                  ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-sm"
                  : "bg-[#151c2c] text-slate-400 border-slate-800/80 hover:border-slate-700 hover:text-slate-200"
              }`}
            >
              All Sections
            </button>

            {playbookData.map((sec) => (
              <button
                key={sec.title}
                onClick={() => setSelectedCategory(sec.title)}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold tracking-wide flex items-center gap-2 transition-all duration-200 cursor-pointer border ${
                  selectedCategory === sec.title
                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-sm"
                    : "bg-[#151c2c] text-slate-400 border-slate-800/80 hover:border-slate-700 hover:text-slate-200"
                }`}
              >
                <span
                  className={`flex items-center opacity-80 ${selectedCategory === sec.title ? "text-emerald-400" : "text-slate-500"}`}
                >
                  {sec.icon}
                </span>
                <span>
                  {sec.title.includes(". ")
                    ? sec.title.split(". ")[1]
                    : sec.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid View Track Loop */}
      <div className="space-y-12 w-full block clear-both">
        {filteredData.length > 0 ? (
          filteredData.map((section) => (
            <section
              key={section.title}
              className="space-y-4 w-full block transition-none"
            >
              {/* Section Header Row */}
              <div className="flex items-center gap-2.5 pb-2 border-b border-slate-800/40 w-full">
                <div className="p-1 rounded bg-slate-950/40 border border-slate-800/60">
                  {section.icon}
                </div>
                <div>
                  <h3 className="text-sm font-extrabold tracking-wide text-slate-200 uppercase font-mono">
                    {section.title}
                  </h3>
                  <span className="text-[10px] font-mono font-semibold text-slate-500 block">
                    {section.topics.length} engineering modules active
                  </span>
                </div>
              </div>

              {/* Sub-Topics Card Collection Layout */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full items-start">
                {section.topics.map((topic) => (
                  <div
                    key={topic.id}
                    className="bg-[#151c2c] border border-slate-800/70 hover:border-slate-700/90 rounded-xl p-4 flex flex-col justify-between items-stretch transition-all duration-200 shadow-md group relative hover:-translate-y-0.5 min-h-35"
                  >
                    <div className="space-y-2">
                      {/* Technical Module Identification Badge */}
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-slate-600 font-bold">
                          #{topic.id}
                        </span>
                        {topic.isLive && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-emerald-950/50 border border-emerald-500/20 text-emerald-400 font-extrabold uppercase tracking-wider text-[9px]">
                            <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                            Live
                          </span>
                        )}
                      </div>

                      {/* Content Block */}
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-slate-100 tracking-wide group-hover:text-emerald-400 transition-colors leading-snug">
                          {topic.title}
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                          {topic.description}
                        </p>
                      </div>
                    </div>

                    {/* Operational Trace Link Trigger */}
                    <div className="pt-3 border-t border-slate-800/40 mt-3 flex justify-end">
                      <button className="text-slate-600 group-hover:text-emerald-400 transition-colors cursor-pointer">
                        <ArrowRight
                          size={14}
                          className="group-hover:translate-x-0.5 transition-transform"
                        />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))
        ) : (
          /* Empty Matrix Fallback Element UI State */
          <div className="w-full text-center py-16 bg-[#151c2c] border border-dashed border-slate-800 rounded-2xl">
            <p className="text-sm text-slate-400">
              No modular backend design elements match your criteria.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="mt-3 text-xs text-emerald-400 hover:underline font-mono cursor-pointer"
            >
              Reset Matrix Fields
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SystemDesignPlaybook;
