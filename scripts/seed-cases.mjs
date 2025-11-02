import mysql from 'mysql2/promise';

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('DATABASE_URL environment variable is required');
  process.exit(1);
}

const dummyCases = [
  {
    caseNumber: 'CASE-2024-001',
    title: 'Package Damaged in Transit - FedEx',
    description: 'Customer reported significant damage to electronics shipment. Box was crushed on one side.',
    status: 'open',
    priority: 'high',
    caseType: 'damages',
    carrier: 'fedex',
    trackingNumber: '123456789012',
    claimAmount: 450.00,
    recoveredAmount: 0,
    aiSuccessProbability: 85,
    aiRecommendation: 'Strong case - clear evidence of carrier mishandling. Recommend filing immediately.',
    createdBy: 1
  },
  {
    caseNumber: 'CASE-2024-002',
    title: 'Late Delivery SLA Violation - UPS',
    description: 'Guaranteed overnight delivery arrived 3 days late. Customer missed important deadline.',
    status: 'investigating',
    priority: 'urgent',
    caseType: 'sla_violations',
    carrier: 'ups',
    trackingNumber: '1Z9999999999999999',
    claimAmount: 125.50,
    recoveredAmount: 0,
    aiSuccessProbability: 92,
    aiRecommendation: 'Excellent case - clear SLA violation with tracking proof. High success probability.',
    createdBy: 1
  },
  {
    caseNumber: 'CASE-2024-003',
    title: 'Billing Adjustment Request - USPS',
    description: 'Overcharged for shipping. Package weight was incorrect on invoice.',
    status: 'evidence_gathering',
    priority: 'medium',
    caseType: 'adjustments',
    carrier: 'usps',
    trackingNumber: '9400111111111111111111',
    claimAmount: 35.75,
    recoveredAmount: 0,
    aiSuccessProbability: 68,
    aiRecommendation: 'Moderate case - need weight verification documentation to strengthen claim.',
    createdBy: 1
  },
  {
    caseNumber: 'CASE-2024-004',
    title: 'Lost Package Claim - DHL',
    description: 'Package never arrived at destination. Last scan shows departure from origin facility.',
    status: 'dispute_filed',
    priority: 'high',
    caseType: 'damages',
    carrier: 'dhl',
    trackingNumber: '1234567890',
    claimAmount: 890.00,
    recoveredAmount: 0,
    aiSuccessProbability: 78,
    aiRecommendation: 'Good case - tracking shows clear gap. Wait for carrier investigation results.',
    createdBy: 1
  },
  {
    caseNumber: 'CASE-2024-005',
    title: 'Dimensional Weight Dispute - FedEx',
    description: 'Charged for incorrect dimensional weight. Our measurements differ significantly.',
    status: 'awaiting_response',
    priority: 'low',
    caseType: 'adjustments',
    carrier: 'fedex',
    trackingNumber: '987654321098',
    claimAmount: 22.30,
    recoveredAmount: 0,
    aiSuccessProbability: 55,
    aiRecommendation: 'Weak case - dimensional weight disputes are difficult. Need certified measurements.',
    createdBy: 1
  },
  {
    caseNumber: 'CASE-2024-006',
    title: 'Delivery Exception - Wrong Address - UPS',
    description: 'Package delivered to wrong address despite correct label. Neighbor confirmed.',
    status: 'under_review',
    priority: 'urgent',
    caseType: 'damages',
    carrier: 'ups',
    trackingNumber: '1Z8888888888888888',
    claimAmount: 320.00,
    recoveredAmount: 0,
    aiSuccessProbability: 88,
    aiRecommendation: 'Strong case - delivery proof shows wrong location. Carrier error confirmed.',
    createdBy: 1
  },
  {
    caseNumber: 'CASE-2024-007',
    title: 'Refund for Duplicate Charges - USPS',
    description: 'Charged twice for same shipment. Need refund for duplicate transaction.',
    status: 'escalated',
    priority: 'medium',
    caseType: 'adjustments',
    carrier: 'usps',
    trackingNumber: '9400222222222222222222',
    claimAmount: 45.80,
    recoveredAmount: 0,
    aiSuccessProbability: 95,
    aiRecommendation: 'Excellent case - clear billing error with transaction records. Should resolve quickly.',
    createdBy: 1
  },
  {
    caseNumber: 'CASE-2024-008',
    title: 'Damaged Fragile Items - FedEx',
    description: 'Glassware shipment arrived shattered. Marked as fragile but mishandled.',
    status: 'resolved_won',
    priority: 'high',
    caseType: 'damages',
    carrier: 'fedex',
    trackingNumber: '555666777888',
    claimAmount: 675.00,
    recoveredAmount: 675.00,
    aiSuccessProbability: 100,
    aiRecommendation: 'Case resolved - full refund received.',
    createdBy: 1
  },
  {
    caseNumber: 'CASE-2024-009',
    title: 'Service Guarantee Refund - UPS',
    description: 'Next Day Air delivery took 2 days. Requesting service guarantee refund.',
    status: 'resolved_lost',
    priority: 'low',
    caseType: 'sla_violations',
    carrier: 'ups',
    trackingNumber: '1Z7777777777777777',
    claimAmount: 85.00,
    recoveredAmount: 0,
    aiSuccessProbability: 0,
    aiRecommendation: 'Case closed - carrier denied claim citing weather exception.',
    createdBy: 1
  },
  {
    caseNumber: 'CASE-2024-010',
    title: 'Missing Signature Confirmation - DHL',
    description: 'Paid for signature required but no signature on file. Package missing.',
    status: 'draft',
    priority: 'medium',
    caseType: 'damages',
    carrier: 'dhl',
    trackingNumber: '9876543210',
    claimAmount: 215.00,
    recoveredAmount: 0,
    aiSuccessProbability: 82,
    aiRecommendation: 'Strong case - signature service not provided as paid. Prepare documentation.',
    createdBy: 1
  }
];

async function seedCases() {
  let connection;
  
  try {
    connection = await mysql.createConnection(DATABASE_URL);
    console.log('Connected to database');
    
    // Insert dummy cases
    for (const caseData of dummyCases) {
      const [result] = await connection.execute(
        `INSERT INTO cases (
          caseNumber, title, description, status, priority, caseType, carrier,
          trackingNumber, claimAmount, recoveredAmount, aiSuccessProbability,
          aiRecommendation, createdBy, createdAt, updatedAt
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
        [
          caseData.caseNumber,
          caseData.title,
          caseData.description,
          caseData.status,
          caseData.priority,
          caseData.caseType,
          caseData.carrier,
          caseData.trackingNumber,
          caseData.claimAmount,
          caseData.recoveredAmount,
          caseData.aiSuccessProbability,
          caseData.aiRecommendation,
          caseData.createdBy
        ]
      );
      console.log(`✓ Created case: ${caseData.caseNumber}`);
    }
    
    console.log(`\n✅ Successfully seeded ${dummyCases.length} cases`);
    
  } catch (error) {
    console.error('Error seeding cases:', error);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

seedCases();
