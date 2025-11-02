CREATE TABLE IF NOT EXISTS cases (
  id INT AUTO_INCREMENT PRIMARY KEY,
  caseNumber VARCHAR(50) NOT NULL UNIQUE,
  title VARCHAR(500) NOT NULL,
  description TEXT,
  status ENUM('draft', 'open', 'investigating', 'evidence_gathering', 'dispute_filed', 'awaiting_response', 'under_review', 'escalated', 'resolved_won', 'resolved_lost', 'closed') DEFAULT 'draft' NOT NULL,
  priority ENUM('low', 'medium', 'high', 'urgent') DEFAULT 'medium' NOT NULL,
  caseType VARCHAR(100) NOT NULL,
  carrier VARCHAR(100),
  trackingNumber VARCHAR(100),
  claimAmount DECIMAL(10, 2),
  recoveredAmount DECIMAL(10, 2),
  assignedTo INT,
  templateId INT,
  aiSuccessProbability INT,
  aiRecommendation TEXT,
  dueDate TIMESTAMP NULL,
  resolvedAt TIMESTAMP NULL,
  createdBy INT NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
  INDEX carrier_idx (carrier),
  INDEX status_idx (status),
  INDEX created_by_idx (createdBy),
  INDEX created_at_idx (createdAt)
);

CREATE TABLE IF NOT EXISTS case_notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  caseId INT NOT NULL,
  content TEXT NOT NULL,
  createdBy INT NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  INDEX case_idx (caseId),
  INDEX created_at_idx (createdAt)
);

CREATE TABLE IF NOT EXISTS case_activities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  caseId INT NOT NULL,
  activityType VARCHAR(100) NOT NULL,
  description TEXT,
  performedBy INT NOT NULL,
  metadata JSON,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  INDEX case_idx (caseId),
  INDEX activity_type_idx (activityType),
  INDEX created_at_idx (createdAt)
);
