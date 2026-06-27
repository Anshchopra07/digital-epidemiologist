export interface DiagnosisRecord {
  id: string;
  date: string;
  scanType: 'Chest X-Ray' | 'Skin Lesion' | 'Retina Scan' | 'Blood Smear';
  disease: string;
  confidence: number; // percentage, e.g. 94
  severity: 'Low' | 'Moderate' | 'High';
  recommendations: string[];
  imageUrl?: string;
  patientName?: string;
}

export interface OutbreakAlert {
  id: string;
  disease: string;
  location: string;
  percentageIncrease: number;
  timeframe: string;
  severity: 'Low' | 'Medium' | 'High';
  date: string;
  description: string;
}

export interface StatsData {
  totalCasesToday: number;
  casesThisWeek: number;
  highSeverityCases: number;
  activeAlertsCount: number;
  diseaseDistribution: { name: string; value: number; color: string }[];
  dailyTrends: { date: string; cases: number; activeAlerts: number }[];
  weeklyCases: { week: string; chestXray: number; skinLesion: number; retinaScan: number; bloodSmear: number }[];
  severityBreakdown: { name: string; value: number; color: string }[];
  hourlyActivity: { time: string; scans: number; predictions: number }[];
}

export const initialHistory: DiagnosisRecord[] = [
  {
    id: "DX-1001",
    date: "2026-06-27T10:30:00Z",
    scanType: "Chest X-Ray",
    disease: "Pneumonia",
    confidence: 94,
    severity: "Moderate",
    recommendations: [
      "Consult a pulmonologist for diagnostic confirmation.",
      "Complete a full course of prescribed antibiotics if bacterial origin is confirmed.",
      "Get plenty of rest and stay hydrated.",
      "Follow up with a chest X-ray in 4-6 weeks to ensure resolution."
    ],
    imageUrl: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "DX-1002",
    date: "2026-06-26T14:15:00Z",
    scanType: "Skin Lesion",
    disease: "Melanoma",
    confidence: 92,
    severity: "High",
    recommendations: [
      "URGENT: Schedule an immediate biopsy with a dermatologist.",
      "Avoid direct sun exposure and apply broad-spectrum SPF 50+ sunscreen.",
      "Perform a full-body skin self-examination.",
      "Do not attempt to scratch, cut, or modify the lesion."
    ],
    imageUrl: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "DX-1003",
    date: "2026-06-25T09:00:00Z",
    scanType: "Retina Scan",
    disease: "Diabetic Retinopathy",
    confidence: 91,
    severity: "High",
    recommendations: [
      "Consult an ophthalmologist for a comprehensive dilated eye exam.",
      "Strictly manage blood glucose, blood pressure, and cholesterol levels.",
      "Consider optical coherence tomography (OCT) mapping.",
      "Schedule follow-ups every 3 to 6 months depending on progression."
    ],
    imageUrl: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "DX-1004",
    date: "2026-06-24T16:45:00Z",
    scanType: "Blood Smear",
    disease: "Malaria (Plasmodium vivax)",
    confidence: 95,
    severity: "High",
    recommendations: [
      "Consult an infectious disease specialist immediately.",
      "Start antimalarial therapy (e.g., Chloroquine or ACT) as prescribed.",
      "Monitor body temperature and watch for severe signs like respiratory distress.",
      "Report local health authorities to facilitate mosquito control measures in your area."
    ],
    imageUrl: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "DX-1005",
    date: "2026-06-23T11:20:00Z",
    scanType: "Chest X-Ray",
    disease: "Normal (No active cardiopulmonary disease)",
    confidence: 97,
    severity: "Low",
    recommendations: [
      "No active infection or disease detected.",
      "Maintain a healthy lifestyle and routine health checkups.",
      "If respiratory symptoms persist, consult a doctor for non-infectious causes."
    ],
    imageUrl: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "DX-1006",
    date: "2026-06-22T13:10:00Z",
    scanType: "Skin Lesion",
    disease: "Benign Nevus",
    confidence: 96,
    severity: "Low",
    recommendations: [
      "Lesion appears benign (normal mole).",
      "Monitor regularly for any changes in size, shape, color, or borders (ABCDE rules).",
      "Use sun protection during peak daylight hours."
    ],
    imageUrl: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "DX-1007",
    date: "2026-06-21T08:50:00Z",
    scanType: "Blood Smear",
    disease: "Normal (No parasites found)",
    confidence: 98,
    severity: "Low",
    recommendations: [
      "No malaria parasites detected in the blood smear.",
      "If fever persists, check for other infectious diseases like Dengue or Typhoid.",
      "Continue using mosquito nets and repellents as a preventive measure."
    ]
  },
  {
    id: "DX-1008",
    date: "2026-06-20T15:30:00Z",
    scanType: "Retina Scan",
    disease: "Glaucoma Suspect",
    confidence: 87,
    severity: "Moderate",
    recommendations: [
      "Schedule a visual field test and intraocular pressure checks.",
      "Discuss family history of glaucoma with your eye care specialist.",
      "Avoid prolonged visual fatigue in low-light environments."
    ]
  }
];

export const initialAlerts: OutbreakAlert[] = [
  {
    id: "AL-201",
    disease: "Dengue",
    location: "Chennai",
    percentageIncrease: 35,
    timeframe: "this week",
    severity: "High",
    date: "2026-06-26",
    description: "Vector-borne Dengue cases have spiked by 35% across Chennai. Municipal corporations are initiating larvicide spraying. Citizens are advised to prevent standing water in residential zones."
  },
  {
    id: "AL-202",
    disease: "Malaria",
    location: "Mumbai Suburban",
    percentageIncrease: 22,
    timeframe: "last 14 days",
    severity: "Medium",
    date: "2026-06-24",
    description: "An uptick in Plasmodium vivax cases has been recorded in suburban wards. Local dispensaries have been stocked with antimalarials. Mosquito net distribution is underway."
  },
  {
    id: "AL-203",
    disease: "Pneumonia / Influenza A",
    location: "Delhi NCR",
    percentageIncrease: 18,
    timeframe: "this month",
    severity: "Low",
    date: "2026-06-20",
    description: "A minor seasonal cluster of respiratory infections has been reported. Mainly affecting pediatric and geriatric groups. Hospitals report stable ward capacities."
  },
  {
    id: "AL-204",
    disease: "Scabies / Skin Infections",
    location: "Kolkata",
    percentageIncrease: 40,
    timeframe: "this week",
    severity: "High",
    date: "2026-06-27",
    description: "High humidity levels have accelerated dermatological outbreak clusters in densely populated areas. School hygiene protocols are being intensified. Topical treatments are being distributed at local clinics."
  }
];

export const initialStats: StatsData = {
  totalCasesToday: 18,
  casesThisWeek: 124,
  highSeverityCases: 14,
  activeAlertsCount: 4,
  diseaseDistribution: [
    { name: "Pneumonia", value: 38, color: "#3B82F6" },
    { name: "Malaria", value: 24, color: "#10B981" },
    { name: "Diabetic Retinopathy", value: 18, color: "#F59E0B" },
    { name: "Melanoma", value: 12, color: "#EF4444" },
    { name: "Normal/Other", value: 32, color: "#6B7280" }
  ],
  dailyTrends: [
    { date: "Jun 22", cases: 12, activeAlerts: 2 },
    { date: "Jun 23", cases: 19, activeAlerts: 2 },
    { date: "Jun 24", cases: 15, activeAlerts: 3 },
    { date: "Jun 25", cases: 22, activeAlerts: 3 },
    { date: "Jun 26", cases: 28, activeAlerts: 4 },
    { date: "Jun 27", cases: 18, activeAlerts: 4 },
    { date: "Jun 28", cases: 10, activeAlerts: 4 }
  ],
  weeklyCases: [
    { week: "Week 23", chestXray: 18, skinLesion: 12, retinaScan: 8, bloodSmear: 15 },
    { week: "Week 24", chestXray: 24, skinLesion: 10, retinaScan: 14, bloodSmear: 20 },
    { week: "Week 25", chestXray: 31, skinLesion: 15, retinaScan: 11, bloodSmear: 18 },
    { week: "Week 26", chestXray: 38, skinLesion: 12, retinaScan: 18, bloodSmear: 24 }
  ],
  severityBreakdown: [
    { name: "Low Risk", value: 50, color: "#10B981" },
    { name: "Moderate", value: 35, color: "#F59E0B" },
    { name: "High Severity", value: 15, color: "#EF4444" }
  ],
  hourlyActivity: [
    { time: "08:00 AM", scans: 4, predictions: 4 },
    { time: "10:00 AM", scans: 8, predictions: 8 },
    { time: "12:00 PM", scans: 15, predictions: 14 },
    { time: "02:00 PM", scans: 12, predictions: 12 },
    { time: "04:00 PM", scans: 9, predictions: 9 },
    { time: "06:00 PM", scans: 6, predictions: 6 },
    { time: "08:00 PM", scans: 3, predictions: 3 }
  ]
};

export const predictImage = (scanType: string): Omit<DiagnosisRecord, 'id' | 'date'> => {
  switch (scanType) {
    case 'Chest X-Ray': {
      const rand = Math.random();
      if (rand < 0.4) {
        return {
          scanType: 'Chest X-Ray',
          disease: 'Pneumonia',
          confidence: Math.floor(Math.random() * 8) + 89, // 89-96%
          severity: 'Moderate',
          recommendations: [
            "Schedule a clinical evaluation with a primary care physician.",
            "Complete chest X-ray surveillance in 4-6 weeks.",
            "If symptoms persist or worsen, seek immediate emergency care."
          ]
        };
      } else if (rand < 0.7) {
        return {
          scanType: 'Chest X-Ray',
          disease: 'Tuberculosis Suspect',
          confidence: Math.floor(Math.random() * 7) + 85, // 85-91%
          severity: 'High',
          recommendations: [
            "URGENT: Sputum smear microscopy and GeneXpert tests are advised.",
            "Isolate in a well-ventilated room to avoid airborne transmission.",
            "Consult an infectious disease specialist for anti-TB drug therapy."
          ]
        };
      } else {
        return {
          scanType: 'Chest X-Ray',
          disease: 'Normal (No abnormalities detected)',
          confidence: Math.floor(Math.random() * 5) + 95, // 95-99%
          severity: 'Low',
          recommendations: [
            "No active cardiopulmonary lesions detected.",
            "Continue general health surveillance and annual wellness examinations."
          ]
        };
      }
    }
    case 'Skin Lesion': {
      const rand = Math.random();
      if (rand < 0.35) {
        return {
          scanType: 'Skin Lesion',
          disease: 'Melanoma Suspect',
          confidence: Math.floor(Math.random() * 8) + 88,
          severity: 'High',
          recommendations: [
            "Schedule a dermatoscopy and biopsy examination.",
            "Protect the lesion from ultraviolet exposure using clothing and sunscreen.",
            "Monitor for changes using the ABCDE melanoma guidelines."
          ]
        };
      } else if (rand < 0.7) {
        return {
          scanType: 'Skin Lesion',
          disease: 'Basal Cell Carcinoma',
          confidence: Math.floor(Math.random() * 8) + 85,
          severity: 'Moderate',
          recommendations: [
            "Consult a dermatologist for surgical excision options.",
            "Schedule regular skin examinations to check for new lesions.",
            "Minimize peak sun exposure."
          ]
        };
      } else {
        return {
          scanType: 'Skin Lesion',
          disease: 'Benign Nevus',
          confidence: Math.floor(Math.random() * 5) + 93,
          severity: 'Low',
          recommendations: [
            "No signs of malignancy. Normal pigmentation.",
            "Apply SPF sunscreen before heavy outdoor activities.",
            "Perform regular skin self-checks."
          ]
        };
      }
    }
    case 'Retina Scan': {
      const rand = Math.random();
      if (rand < 0.5) {
        return {
          scanType: 'Retina Scan',
          disease: 'Diabetic Retinopathy',
          confidence: Math.floor(Math.random() * 8) + 89,
          severity: 'High',
          recommendations: [
            "Consult an ophthalmologist for a dilated fundus exam.",
            "Ensure tight glycemic and blood pressure controls.",
            "Schedule a fluorescein angiography if recommended by your eye physician."
          ]
        };
      } else if (rand < 0.75) {
        return {
          scanType: 'Retina Scan',
          disease: 'Glaucoma Risk Detected',
          confidence: Math.floor(Math.random() * 8) + 84,
          severity: 'Moderate',
          recommendations: [
            "Schedule a tonometry test to measure intraocular pressure.",
            "Take automated visual field assessments.",
            "Review family history of glaucoma."
          ]
        };
      } else {
        return {
          scanType: 'Retina Scan',
          disease: 'Normal Fundus',
          confidence: Math.floor(Math.random() * 5) + 94,
          severity: 'Low',
          recommendations: [
            "Optic disc and macula appear healthy.",
            "Perform annual dilated eye checkups if diabetic."
          ]
        };
      }
    }
    case 'Blood Smear': {
      const rand = Math.random();
      if (rand < 0.6) {
        return {
          scanType: 'Blood Smear',
          disease: 'Malaria (Plasmodium falciparum)',
          confidence: Math.floor(Math.random() * 8) + 90,
          severity: 'High',
          recommendations: [
            "URGENT: Falciparum malaria requires immediate medical attention.",
            "Initiate Artemisinin-based Combination Therapy (ACT) as prescribed.",
            "Monitor hydration levels and watch for signs of cerebral malaria."
          ]
        };
      } else if (rand < 0.8) {
        return {
          scanType: 'Blood Smear',
          disease: 'Malaria (Plasmodium vivax)',
          confidence: Math.floor(Math.random() * 6) + 91,
          severity: 'High',
          recommendations: [
            "Consult a physician for anti-malarial treatments (e.g. Chloroquine + Primaquine).",
            "Get sufficient bed rest and stay hydrated.",
            "Complete the full therapeutic course to eradicate hypnozoites in the liver."
          ]
        };
      } else {
        return {
          scanType: 'Blood Smear',
          disease: 'Normal (No intraerythrocytic parasites)',
          confidence: Math.floor(Math.random() * 4) + 96,
          severity: 'Low',
          recommendations: [
            "No parasites identified in the examined blood smear fields.",
            "Consider differential diagnoses for fever, such as viral illnesses."
          ]
        };
      }
    }
    default:
      return {
        scanType: 'Chest X-Ray',
        disease: 'Pneumonia',
        confidence: 94,
        severity: 'Moderate',
        recommendations: ["Consult a physician."]
      };
  }
};
