export type RiskLevel = "Low" | "Medium" | "High";

export interface BehaviorMetrics {
  sleep: number;
  mobility: number;
  socialActivity: number;
  timestamp: Date;
}

function rand(min: number, max: number) {
  return Math.round((Math.random() * (max - min) + min) * 10) / 10;
}

export function generateMetrics(): BehaviorMetrics {
  return {
    sleep: rand(4, 9),
    mobility: rand(20, 100),
    socialActivity: rand(10, 100),
    timestamp: new Date(),
  };
}

export function computeRisk(m: BehaviorMetrics): RiskLevel {
  if (m.sleep < 5.5 && m.mobility < 40 && m.socialActivity < 30) return "High";
  const degraded =
    (m.sleep < 6 ? 1 : 0) +
    (m.mobility < 50 ? 1 : 0) +
    (m.socialActivity < 40 ? 1 : 0);
  if (degraded >= 2) return "Medium";
  return "Low";
}

export function getAIInsight(
  risk: RiskLevel,
  metrics: BehaviorMetrics,
): string {
  if (risk === "High") {
    return `Critical behavioral pattern detected. Sleep duration of ${metrics.sleep} hrs is significantly below the recovery threshold (6+ hrs), combined with severely restricted mobility (${metrics.mobility}%) and social withdrawal (${metrics.socialActivity}% activity). These simultaneous indicators align with pre-relapse behavioral signatures. Immediate peer support intervention is strongly recommended.`;
  }
  if (risk === "Medium") {
    return `Emerging risk patterns identified. One or more behavioral metrics — sleep (${metrics.sleep} hrs), mobility (${metrics.mobility}%), or social activity (${metrics.socialActivity}%) — are trending below healthy baselines. Continued monitoring is advised, and a check-in with your support network is recommended within 24 hours.`;
  }
  return `Behavioral indicators remain within healthy parameters. Sleep is at ${metrics.sleep} hrs, mobility at ${metrics.mobility}%, and social engagement at ${metrics.socialActivity}%. Consistent patterns suggest stable recovery progress. Keep maintaining your routines and support connections.`;
}

export function getSuggestedActions(risk: RiskLevel): string[] {
  if (risk === "High") {
    return [
      "Contact your peer support or sponsor immediately",
      "Attend a support group meeting today",
      "Practice grounding techniques (5-4-3-2-1 method)",
      "Notify your care coordinator for a check-in call",
    ];
  }
  if (risk === "Medium") {
    return [
      "Reach out to a trusted friend or support contact",
      "Prioritize 7–8 hours of sleep tonight",
      "Schedule a 20-minute outdoor walk",
      "Journal your current emotional state",
    ];
  }
  return [
    "Continue your current sleep and activity routines",
    "Attend your weekly support group session",
    "Celebrate your consistent recovery milestones",
    "Check in with your peer contact this week",
  ];
}

export function generate7DayHistory(): Array<
  BehaviorMetrics & { risk: RiskLevel }
> {
  return Array.from({ length: 7 }, (_, i) => {
    const m = generateMetrics();
    m.timestamp = new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000);
    return { ...m, risk: computeRisk(m) };
  });
}

export function varyMetrics(current: BehaviorMetrics): BehaviorMetrics {
  function clamp(v: number, min: number, max: number) {
    return Math.max(
      min,
      Math.min(
        max,
        Math.round((v + (Math.random() - 0.5) * 0.1 * v) * 10) / 10,
      ),
    );
  }
  return {
    sleep: clamp(current.sleep, 4, 9),
    mobility: clamp(current.mobility, 20, 100),
    socialActivity: clamp(current.socialActivity, 10, 100),
    timestamp: new Date(),
  };
}

export const MOCK_USERS = [
  {
    id: 1,
    name: "Arjun Sharma",
    role: "User",
    risk: "High" as RiskLevel,
    lastActive: "2 min ago",
    metrics: generateMetrics(),
  },
  {
    id: 2,
    name: "Priya Nair",
    role: "User",
    risk: "Medium" as RiskLevel,
    lastActive: "15 min ago",
    metrics: generateMetrics(),
  },
  {
    id: 3,
    name: "Rahul Verma",
    role: "User",
    risk: "Low" as RiskLevel,
    lastActive: "1 hr ago",
    metrics: generateMetrics(),
  },
  {
    id: 4,
    name: "Sneha Iyer",
    role: "User",
    risk: "High" as RiskLevel,
    lastActive: "5 min ago",
    metrics: generateMetrics(),
  },
  {
    id: 5,
    name: "Kiran Patel",
    role: "User",
    risk: "Low" as RiskLevel,
    lastActive: "3 hr ago",
    metrics: generateMetrics(),
  },
];

export const MOCK_ALERTS = [
  {
    id: 1,
    userId: 1,
    userName: "Arjun Sharma",
    risk: "High" as RiskLevel,
    message: "Sleep dropped to 4.2 hrs, mobility at 25%",
    time: "2 min ago",
    responded: false,
  },
  {
    id: 2,
    userId: 4,
    userName: "Sneha Iyer",
    risk: "High" as RiskLevel,
    message: "Social isolation detected — 3-day consecutive pattern",
    time: "5 min ago",
    responded: false,
  },
  {
    id: 3,
    userId: 2,
    userName: "Priya Nair",
    risk: "Medium" as RiskLevel,
    message: "Sleep quality degraded below recovery threshold",
    time: "1 hr ago",
    responded: true,
  },
];
