# Hellcat AI V4 - Implementation Tracker

## 🔥 CURRENT SESSION STATUS (Latest Update)

### ✅ Just Completed
- [x] Fixed dropdown and dialog transparency issues with comprehensive CSS fixes
- [x] Fixed sidebar transparency - now has solid dark background
- [x] Enhanced CSS with proper backgrounds for all Radix UI components
- [x] Server restarted successfully and running on port 3000

### 🚧 Active Issues to Fix Now
- [x] Fix HellcatAI theme not applying correctly (theme selector shows it but doesn't apply dark slate + green colors)
- [ ] Add elegant 3D silver icons for each main menu item
- [ ] Rename "Cases" menu to "Shipping Management" throughout entire codebase
- [ ] Audit all pages and subpages for double menu issues
- [ ] Check for 404 errors on all routes
- [ ] Verify all page functions are properly wired
- [ ] Fix TypeScript spread operator errors proactively
- [ ] Improve TypeScript error handling approach (actually fix errors, don't ignore them)

### 📋 Next Immediate Priorities
1. [ ] Investigate Voice Command auto-open behavior
2. [ ] Clear TypeScript cache completely
3. [ ] Add screenshot upload to Case Detail page
4. [ ] Implement tube certification tracking
5. [ ] Create dispute letter PDF export with Google Docs integration
6. [ ] Complete ShipStation browser automation workflow

### 📊 Overall Progress
- Platform is ~40% complete (per SYSTEM_ASSESSMENT.md)
- Core infrastructure: 90% complete
- Cases module: 75% complete  
- Orders module: 60% complete
- Inventory module: 70% complete
- Reports module: 50% complete
- CRM module: 40% complete
- Intelligence module: 10% complete (placeholder pages only)

---

## PHASE 1: Foundation & Navigation Structure (Days 1-2)
**Checkpoint 1: Navigation Structure**

### Tasks
- [ ] Update theme to Bloomberg Terminal style (dark + ShipStation green)
- [ ] Create comprehensive navigation structure with all modules
- [ ] Build new DashboardLayout with collapsible menus
- [ ] Migrate Intelligence module to submenu
- [ ] Create placeholder pages for all sections
- [ ] Update App.tsx with new routing
- [ ] Test navigation on desktop and mobile
- [ ] Verify theme consistency across all pages

### Deliverables
- [ ] Complete navigation visible with all modules
- [ ] Bloomberg Terminal theme applied
- [ ] Intelligence integrated as Module 7
- [ ] All placeholder pages accessible
- [ ] Mobile responsive navigation

---

## PHASE 2: Complete Database Schema (Days 3-4)
**Status: Not Started**

---

## PHASE 3: Cases Module Core (Days 5-8)
**Status: Not Started**

---

## PHASE 4: Evidence Upload & OCR (Days 9-11)
**Status: Not Started**

---

## PHASE 5: AI Dispute Letter Generation (Days 12-14)
**Status: Not Started**

---

## PHASE 6: ShipStation Integration (Days 15-18)
**Status: Not Started**

---

## PHASE 7: Gmail Monitoring (Days 19-21)
**Status: Not Started**

---

## PHASE 8: PO/Inventory Management (Days 22-26)
**Status: Not Started**

---

## PHASE 9: CRM System (Days 27-31)
**Status: Not Started**

---

## PHASE 10: AI Predictions & Prescriptions (Days 32-35)
**Status: Not Started**

---

## PHASE 11: Voice Commands (Days 36-38)
**Status: Not Started**

---

## PHASE 12: Analytics & Reporting (Days 39-41)
**Status: Not Started**

---

## PHASE 13: Multi-Channel Integration (Days 42-43)
**Status: Not Started**

---

## PHASE 14: Performance Optimization (Days 44-45)
**Status: Not Started**

---

## PHASE 15: Polish & Documentation (Day 46)
**Status: Not Started**


### New Request: Theme Switcher
- [x] Implement 4 switchable themes (Blue, Dark Gray, Night, Light)
- [x] Add theme dropdown in bottom left of sidebar
- [x] Update CSS with theme-specific color variables
- [x] Persist theme selection in localStorage
- [x] Apply brand guide design specifications
- [x] Fix nested anchor tag error in navigation


### Bug Fixes Required
- [x] Fix font color contrast - text is invisible on dark backgrounds
- [x] Move theme selector from sidebar to Settings page under Design section
- [x] Fix theme CSS to use proper foreground/background color variables
- [x] Ensure all text is readable across all 4 themes


### Bloomberg Terminal Styling
- [x] Update color scheme to authentic Bloomberg colors (dark backgrounds, teal/cyan positive, red negative)
- [x] Implement dense information layout with efficient typography
- [x] Add monospace font for numerical data
- [x] Create sharp, professional UI elements (minimal border radius)
- [x] Implement table styles with subtle dividers
- [x] Update button and form styles to match Bloomberg aesthetic


### Text Contrast Fix
- [x] Increase foreground text brightness for dark themes (95% → 98%)
- [x] Increase muted text brightness (60% → 75%)
- [x] Ensure all text is easily readable on dark backgrounds


### Component Text Color Fix
- [x] Update Dashboard component to use text-foreground and text-card-foreground classes
- [x] Add global CSS rule to force foreground color on all elements
- [x] Ensure all components use semantic color classes instead of hardcoded colors
- [x] Verify text is visible across all components


### CSS Specificity Fix
- [x] Remove overly aggressive global color rule
- [x] Use direct CSS color assignment instead of @apply
- [x] Fix dropdown and card text readability
- [x] Ensure text is visible across all components without breaking UI


### Theme & Accessibility Enhancements
- [x] Add font size customization setting (Small, Medium, Large, Extra Large)
- [x] Implement "System" theme option that matches OS theme preference
- [x] Refine dark mode with slightly off-black background (4% lightness instead of pure black)
- [x] Improve secondary text contrast in dark themes
- [x] Add CSS variables for responsive font sizing
- [x] Auto-detect system theme changes in real-time


### Bug: Theme Changes Not Applying
- [x] Debug theme selector - changes not applying when selected
- [x] Fixed malformed CSS selectors ([data-t.theme-blue → [data-theme="blue"])
- [x] Check if CSS theme classes are properly defined
- [x] Verify theme attribute is being set on document root


## Phase 2: Complete Database Schema (59 Tables)

**Status**: Schema designed and ready for migration. All TypeScript errors resolved.

### Core Case Management Tables
- [x] cases - Main case/dispute records with status tracking
- [ ] case_documents - All files and evidence attached to cases
- [ ] case_notes - Timeline notes and updates
- [ ] case_activities - Activity log for audit trail
- [ ] case_templates - Reusable case templates
- [ ] dispute_letters - Generated dispute letters with versions

### Shipment & Order Tables
- [ ] shipments - Core shipment data from carriers
- [ ] orders - Order data from ShipStation/WooCommerce
- [ ] tracking_events - Detailed tracking history
- [ ] delivery_guarantees - Service guarantee tracking
- [ ] shipment_audits - Automated audit results
- [ ] discrepancies - Detected billing/service issues

### Carrier & Service Tables
- [ ] carriers - FedEx, UPS, USPS, DHL data
- [ ] carrier_services - Service types and guarantees
- [ ] carrier_terms - Terms of service versions
- [ ] carrier_rate_cards - Pricing structures
- [ ] carrier_accounts - Multi-account management

### Financial Tables
- [ ] invoices - Carrier invoices
- [ ] invoice_line_items - Detailed charges
- [ ] refunds - Refund requests and status
- [ ] payments - Payment tracking
- [ ] cost_analysis - Cost breakdown analytics

### Inventory & Product Tables
- [ ] products - Product catalog with dimensions
- [ ] product_dimensions - Standard dimension references
- [ ] inventory_levels - Stock tracking
- [ ] purchase_orders - PO management
- [ ] po_line_items - PO details
- [ ] receiving_logs - Receiving history
- [ ] sku_mappings - AI-learned SKU associations

### CRM Tables
- [ ] contacts - People contacts
- [ ] companies - Company/organization records
- [ ] deals - Sales pipeline
- [ ] crm_activities - CRM interaction log
- [ ] crm_notes - Contact/company notes

### AI & Knowledge Base Tables
- [ ] ai_knowledge_base - Segmented knowledge (admin/legal/case/precedent)
- [ ] ai_conversations - Chat history with context
- [ ] ai_actions - AI-executed actions log
- [ ] case_precedents - Historical case outcomes
- [ ] success_predictions - AI probability scores
- [ ] ai_recommendations - Proactive suggestions

### Integration & Sync Tables
- [ ] integration_configs - API credentials vault
- [ ] sync_logs - Data sync history
- [ ] webhook_events - Incoming webhooks
- [ ] api_requests - Outbound API log
- [ ] data_sources - Source attribution tracking

### Document & Template Tables
- [ ] document_templates - Letter templates with letterhead
- [ ] document_versions - Template version history
- [ ] generated_documents - Final output documents
- [ ] reference_documents - Permanent proof documents (Yazoo doc)

### Monitoring & Alerts Tables
- [ ] monitoring_rules - Automated check rules
- [ ] alerts - System-generated alerts
- [ ] notifications - User notifications
- [ ] email_monitoring - Gmail integration tracking

### Voice & Audio Tables
- [ ] voice_commands - 80+ command definitions
- [ ] voice_recordings - Audio recordings
- [ ] transcriptions - Speech-to-text results
- [ ] voice_actions - Command execution log

### User & Security Tables
- [ ] user_roles - Admin/user role definitions
- [ ] user_permissions - Granular permissions
- [ ] audit_logs - Complete audit trail
- [ ] credentials_vault - Encrypted API keys

### Analytics & Reporting Tables
- [ ] reports - Saved report definitions
- [ ] report_schedules - Automated report runs
- [ ] metrics - KPI tracking
- [ ] dashboards - Custom dashboard configs


## Phase 3: Cases Module Core Functionality (Days 3-6)

### Backend - Database Helpers
- [x] Create case CRUD operations in server/db.ts
- [x] Add case filtering and search helpers
- [x] Implement case status transition logic
- [x] Add case notes and activities helpers

### Backend - tRPC Routers
- [x] cases.list - Get all cases with filters
- [x] cases.get - Get single case details
- [x] cases.create - Create new case
- [x] cases.update - Update case details
- [x] cases.updateStatus - Change case status
- [x] cases.addNote - Add timeline note
- [x] cases.getNotes - Get case notes
- [x] cases.getActivities - Get activity log

### Frontend - Cases List Page
- [x] Build cases table with sorting and filtering
- [x] Add case type filters (Adjustments, Damages, SLA)
- [x] Display tracking ID, case number, status
- [x] Show AI success probability
- [x] Implement search functionality
- [x] Add status and priority badges with colors

### Frontend - Case Details Page
- [x] Create case detail view layout
- [x] Display all case information
- [ ] Add "Capture Proof" button (top right + near tracking ID)
- [x] Show timeline of notes and activities
- [x] Add status change controls
- [ ] Implement edit mode for case fields

### Frontend - Create Case Page
- [ ] Build case creation form
- [ ] Add carrier selection dropdown
- [ ] Implement case type selection
- [ ] Add tracking ID input with validation
- [ ] Include order number fields (ShipStation, WooCommerce)
- [ ] Add claim amount and description fields


### Bug Fixes - Phase 3
- [x] Create database tables from schema (cases, case_notes, case_activities)
- [x] Fix SelectItem empty string values in AllCases filters


### Bug Fix - Double Sidebar
- [x] Remove DashboardLayout wrapper from AllCases page (already wrapped in App.tsx)
- [x] Remove DashboardLayout wrapper from NewCase page
- [x] Check all other pages for double wrapping


### Bug Fix - Dropdown Transparency
- [x] Fix SelectContent background - should be solid, not transparent
- [x] Add proper z-index elevation to dropdown menus (z-index: 50)
- [x] Add CSS rules for solid popover/listbox backgrounds


### Test Data Creation
- [x] Create dummy cases with various statuses (Draft, Open, Investigating, etc.)
- [x] Add cases for different carriers (FedEx, UPS, USPS, DHL)
- [x] Include different case types (Adjustments, Damages, SLA)
- [x] Add varying priorities and AI success probabilities
- [x] Seeded 10 test cases successfully
- [ ] Test all filters and search functionality with real data


### Missing Route - Case Detail Page
- [x] Create CaseDetail page component
- [x] Add route /cases/:id to App.tsx
- [x] Display case information, timeline, notes, and activities
- [x] Add status update functionality
- [x] Add note/comment functionality


### Bug Fixes - Database Schema Missing Tables
- [x] Create case_notes table in database
- [x] Create case_activities table in database
- [x] Fix seed script to handle duplicate entries (cleared existing data)
- [x] Run database migration to create missing tables
- [x] Successfully seeded 10 test cases


### Current Work: Create Case Page Implementation
- [ ] Design Create Case form layout with all required fields
- [ ] Add carrier dropdown (FedEx, UPS, USPS, DHL, OnTrac, Amazon Logistics)
- [ ] Add case type selection (Billing Adjustments, Package Damages, SLA Violations, Lost Packages, Incorrect Charges)
- [ ] Add tracking number input with format validation
- [ ] Add order number fields (ShipStation ID, WooCommerce Order #)
- [ ] Add claim amount input (currency formatted)
- [ ] Add description textarea
- [ ] Add priority selector (Low, Medium, High, Urgent)
- [ ] Implement form validation
- [ ] Create tRPC mutation for case creation
- [ ] Add success/error toast notifications
- [ ] Redirect to case detail page after creation
- [ ] Test form submission with various data


## Phase 4: AI-Powered Document Upload & Auto-Fill (Current Priority)

### Frontend - Drag & Drop Upload Interface
- [x] Create drag & drop zone component on Create Case page
- [x] Add file upload UI with progress indicator
- [x] Support multiple file types (PDF, images, emails)
- [x] Show preview of uploaded documents
- [x] Display extracted data in review panel
- [x] Add "Use Extracted Data" button to auto-fill form
- [x] Show confidence scores for extracted fields

### Backend - AI Document Extraction
- [x] Create document upload endpoint with S3 storage
- [x] Implement LLM-based document parsing
- [x] Extract key fields: carrier, tracking number, case type, claim amount, description
- [x] Handle various document formats (invoices, tracking reports, emails, screenshots)
- [x] Return structured JSON with extracted data and confidence scores
- [ ] Store extraction results for learning (future enhancement)

### Learning System
- [x] Create extraction_history table to store AI extractions
- [x] Track user corrections to improve accuracy
- [x] Build feedback loop when user modifies extracted data
- [x] Implement extraction statistics and monitoring
- [ ] Generate training examples from successful extractions (future enhancement)
- [ ] Implement confidence scoring based on historical accuracy (future enhancement)

### Document Types to Support
- [ ] Carrier invoices (FedEx, UPS, USPS, DHL)
- [ ] Tracking reports and delivery confirmations
- [ ] Email correspondence from carriers
- [ ] Screenshots of carrier portals
- [ ] Shipping labels and receipts


## Current Work: Complete Phase 3 Remaining Features

### Feature: Capture Proof Functionality
- [ ] Add "Capture Proof" button to Case Detail page header
- [ ] Add "Capture Proof" button near tracking number field
- [ ] Implement screenshot capture dialog
- [ ] Allow URL input for tracking pages
- [ ] Capture screenshot of tracking page
- [ ] Upload screenshot to S3 storage
- [ ] Attach screenshot to case as evidence
- [ ] Display captured proofs in case documents section
- [ ] Add timestamp and source URL to proof metadata

### Feature: Edit Mode for Case Fields
- [ ] Add "Edit" button to Case Detail page
- [ ] Enable inline editing for case title
- [ ] Enable inline editing for description
- [ ] Enable inline editing for carrier
- [ ] Enable inline editing for tracking number
- [ ] Enable inline editing for claim amount
- [ ] Enable inline editing for priority
- [ ] Add validation for required fields
- [ ] Implement save/cancel buttons
- [ ] Show success/error messages
- [ ] Update case activities log when fields are edited


## Current Work: Next 3 Features

### Feature 1: Edit Mode for Case Fields
- [x] Add edit button to Case Detail page
- [x] Implement inline editing for title, description, carrier, tracking number
- [x] Add validation for required fields
- [x] Show save/cancel buttons when editing
- [x] Update case via tRPC mutation
- [x] Show success/error toast messages

### Feature 2: ShipStation Integration
- [x] Add ShipStation API credentials to secrets
- [x] Create shipstation integration module in server
- [x] Implement order sync endpoint
- [x] Auto-create cases from delivery exceptions
- [x] Sync tracking numbers and customer info
- [ ] Add ShipStation settings page to UI (future)
- [x] Show sync status and last sync time

### Feature 3: Gmail Monitoring
- [x] Set up Gmail API integration using MCP
- [x] Monitor inbox for carrier emails (UPS, FedEx, USPS, DHL)
- [x] Extract tracking updates from emails
- [x] Detect delivery issues and exceptions
- [x] Auto-create cases from problem notifications
- [ ] Add Gmail settings page to configure monitoring (future)
- [x] Show email processing status


## New Feature: Automatic Case Flagging

### Backend - Flagging Logic
- [x] Add isFlagged boolean field to cases table schema
- [x] Add flagReason text field to store why case was flagged
- [x] Update ShipStation sync to automatically flag high-severity exceptions
- [x] Add flag/unflag mutations to cases router
- [x] Store flag metadata (timestamp, reason, auto vs manual)

### Frontend - Flag Display & Filtering
- [x] Add flag icon badge to case cards in All Cases list
- [x] Show flag reason on hover
- [x] Add "Flagged Only" filter toggle to All Cases page
- [ ] Add flag/unflag button to Case Detail page (future enhancement)
- [ ] Show flag history in activity timeline (future enhancement)


## Current Work: Next 3 Major Modules

### Phase 6: Orders Module
- [ ] Create orders table schema with multi-channel support
- [ ] Add order sync from ShipStation
- [ ] Build Orders list page with filters
- [ ] Create Order detail page
- [ ] Link orders to cases automatically
- [ ] Show order status and tracking

### Phase 8: Inventory Management
- [ ] Create purchase_orders and inventory tables
- [ ] Build PO creation form
- [ ] Add inventory tracking page
- [ ] Implement stock level alerts
- [ ] Link inventory to orders
- [ ] Add supplier management

### Phase 12: Analytics Dashboard
- [ ] Create analytics queries for case metrics
- [ ] Build dashboard with KPI cards
- [ ] Add charts for success rates and trends
- [ ] Show carrier performance metrics
- [ ] Implement date range filters
- [ ] Add export functionality


## Bug Fix - 404 Error on /purchase-orders Route
- [x] Fix routing configuration in App.tsx for /purchase-orders path
- [x] Verify route is properly registered
- [x] Test that /purchase-orders loads correctly


## Purchase Orders Page Enhancements
- [x] Add search bar to filter POs by vendor name or order number
- [x] Implement Create New PO button with form dialog for entering new order details
- [x] Add status indicators (Pending, Approved, Shipped) with color badges to each order


## 🚀 Comprehensive Feature Implementation Roadmap

### Dashboard Presentation Cards Redesign
- [x] Redesign module cards with animated metrics and sparklines
- [x] Add real-time status indicators and health scores
- [x] Implement contextual AI-generated insights on cards
- [x] Add quick action buttons to cards
- [x] Create stunning visual hierarchy with gradients and shadows
- [x] Add micro-interactions and hover effects
- [x] Display key metrics (count, trend, status) on each card

### AI-Powered Features - Invoice OCR
- [x] Implement AI invoice OCR for PDF and image uploads
- [x] Extract vendor, amounts, line items, dates automatically
- [x] Show confidence scoring for extracted data
- [x] Auto-create POs from recognized invoices
- [ ] Support multi-language OCR (English, Spanish, Chinese)

### AI-Powered Features - Voice Commands
- [x] Implement voice-to-text for creating POs via voice
- [x] Add natural language search ("show orders over $5k last month")
- [x] Voice-activated navigation and commands
- [ ] Voice notes transcription for cases
- [ ] Multi-language voice support

### AI-Powered Features - Predictive Analytics
- [ ] Demand forecasting based on historical patterns
- [ ] Reorder point alerts with AI suggestions
- [ ] Price anomaly detection in POs
- [ ] Vendor performance auto-scoring
- [ ] Case resolution time prediction

### Import/Export Capabilities
- [x] CSV import for POs, inventory, vendors
- [x] Excel (.xlsx) import with multi-sheet support
- [x] Drag-and-drop file upload interface
- [x] Data validation preview before import
- [x] Multi-format export (CSV, Excel, PDF, JSON)
- [ ] Scheduled exports with email delivery
- [x] Print-optimized PDF generation for POs
- [x] QR code and barcode label generation

### Advanced Inventory Features
- [ ] Multi-location inventory tracking
- [ ] Bin/shelf location management
- [ ] Serial number and batch/lot tracking
- [ ] Expiration date alerts
- [ ] Cycle counting interface
- [ ] Stock transfer between locations
- [ ] ABC analysis classification
- [ ] Dead stock identification
- [ ] Inventory valuation reports (FIFO/LIFO)

### Advanced PO Features
- [ ] Multi-level PO approval workflows
- [ ] PO templates for quick reordering
- [ ] Partial receiving with multiple shipments
- [ ] Three-way matching (PO → Receipt → Invoice)
- [ ] Vendor comparison and spend analysis
- [ ] Lead time tracking and visualization
- [ ] Budget tracking against POs
- [ ] Multi-currency support

### Analytics & Reporting
- [ ] Real-time interactive dashboards with auto-refresh
- [ ] Customizable dashboard widgets (drag-and-drop)
- [ ] Interactive charts with drill-down capability
- [ ] Trend analysis with comparison views (YoY, MoM)
- [ ] Inventory valuation and aging reports
- [ ] Vendor performance scorecards
- [ ] Case resolution metrics dashboard
- [ ] Custom report builder

### Smart Notifications
- [ ] Low stock alerts (email/in-app)
- [ ] Overdue PO notifications
- [ ] Price change alerts
- [ ] Case escalation auto-alerts
- [ ] Shipment tracking updates
- [ ] In-app notification center with bell icon
- [ ] Digest email summaries (daily/weekly)

### Enhanced UX Features
- [ ] Bulk actions for multiple items
- [ ] Inline table editing
- [ ] Keyboard shortcuts (Cmd+K search, etc.)
- [ ] Saved custom views and filters
- [ ] Column customization (show/hide/reorder)
- [ ] Advanced multi-criteria filters
- [ ] Quick search with autocomplete
- [ ] Recent items and favorites
- [ ] Loading skeletons and smooth transitions

### Mobile & Offline
- [ ] Progressive Web App (PWA) setup
- [ ] Offline mode with sync
- [ ] Mobile barcode scanning via camera
- [ ] Photo capture for damage/receipts
- [ ] Touch-optimized mobile UI
- [ ] Mobile push notifications

### Integrations
- [ ] ShipStation deep integration (two-way sync)
- [ ] Email-to-case (Gmail/Outlook)
- [ ] Carrier API tracking (FedEx, UPS, USPS)
- [ ] Slack notifications integration
- [ ] Webhook/API for external systems
- [ ] Google Sheets live sync

### Security & Compliance
- [ ] Role-based permissions system
- [ ] Complete audit trail logging
- [ ] Change history for all records
- [ ] Two-factor authentication (2FA)
- [ ] API key management
- [ ] Data export for compliance

### Workflow Automation
- [ ] Automated reordering when stock hits reorder point
- [ ] Auto-assignment rules for cases
- [ ] Conditional workflows (if-then rules)
- [ ] Email automation on events
- [ ] Scheduled batch processing


## Bug Fix - tRPC Validation Errors on /inventory
- [x] Fix NaN values being passed to caseId parameter in tRPC calls
- [x] Fix NaN values being passed to id parameter in tRPC calls
- [x] Test /inventory page to ensure no validation errors


## Next Development Sprint - Analytics & AI Predictions

### Analytics Dashboard with Charts
- [x] Create comprehensive analytics page with interactive charts
- [x] Add revenue trend chart (line chart with time series)
- [x] Add case status distribution (pie/donut chart)
- [x] Add order volume chart (bar chart by month)
- [x] Add inventory turnover metrics
- [x] Implement date range filters
- [x] Add export chart data functionality

### Smart Inventory Predictions with AI
- [x] Create AI-powered reorder suggestions page
- [x] Implement demand forecasting algorithm
- [x] Calculate optimal reorder points based on historical data
- [x] Show predicted stockout dates
- [x] Add confidence scores for predictions
- [x] Generate automated reorder recommendations
- [x] Display cost savings from optimized ordering


## Batch 1 & 2 Development Sprint

### Bulk Operations
- [x] Add checkbox column to AllCases table for multi-select
- [x] Implement "Select All" checkbox in table header
- [x] Create bulk action toolbar that appears when items selected
- [x] Add bulk status update action
- [ ] Add bulk assign action
- [x] Add bulk delete action with confirmation
- [x] Add bulk export action
- [x] Show selection count in toolbar

### Advanced Filters
- [x] Create filter panel component with collapsible sections
- [x] Add date range filter (from/to dates)
- [x] Add status multi-select filter
- [x] Add amount range filter (min/max)
- [x] Add priority filter
- [x] Add search by case number/tracking number
- [x] Implement "Save Filter" functionality with name
- [x] Implement "Load Saved Filter" dropdown
- [x] Add "Clear All Filters" button
- [x] Show active filter count badge

### Real-time Notifications
- [x] Create notification context/provider
- [x] Add toast notification for case status changes
- [x] Add toast for low stock alerts
- [x] Add toast for PO approval/rejection
- [x] Add toast for new case assignments
- [x] Implement notification sound toggle
- [x] Add notification history panel
- [x] Show unread notification count badge

### Audit Trail
- [x] Create AuditTrail page with timeline view
- [x] Log all case status changes
- [x] Log all PO creations/updates
- [x] Log inventory adjustments
- [x] Show user who made change
- [x] Show timestamp for each change
- [x] Show before/after values
- [x] Add filter by module (Cases/Orders/Inventory)
- [x] Add filter by user
- [x] Add filter by date range
- [x] Add export audit log functionality


## User-Requested Improvements

### Make Case Numbers Clickable
- [x] Convert case numbers in AllCases table to clickable links
- [x] Links should navigate to /cases/:id route
- [x] Add hover effect to indicate clickability

### Fill Templates Page
- [x] Create template management interface
- [x] Add pre-built case templates (Damage, Lost Package, SLA Violation, etc.)
- [x] Implement create template from existing case
- [x] Add edit/delete template functionality
- [x] Add "Use Template" button to create new case from template

### Create Cases Settings Page
- [x] Create CasesSettings.tsx page
- [x] Add route for /cases/settings
- [x] Implement settings for default values, workflows, notifications
- [x] Add case number format configuration
- [x] Add auto-assignment rules
- [x] Add SLA threshold settings

### Replicate SellerCloud Orders Module
- [ ] Research SellerCloud Orders structure and fields
- [ ] Create comprehensive orders schema with all SellerCloud fields
- [ ] Implement order management page with all columns
- [ ] Add order detail page with complete information
- [ ] Implement order fulfillment workflow
- [ ] Add shipping integration fields
- [ ] Create order status tracking
- [ ] Add batch processing capabilities
- [ ] Implement order search and filters

### Replicate SellerCloud Inventory Module
- [ ] Research SellerCloud Inventory structure and fields
- [ ] Create comprehensive inventory schema with all SellerCloud fields
- [ ] Implement inventory management page with all columns
- [ ] Add SKU management with variants
- [ ] Implement warehouse/location tracking
- [ ] Add inventory adjustment workflows
- [ ] Create reorder point automation
- [ ] Add inventory reports and analytics
- [ ] Implement barcode/SKU scanning


## ShipStation AI Browser Automation
- [x] Create ShipStation Auto-Import page with browser automation UI
- [x] Implement ShipStation login detection and session management
- [x] Build automated data extraction from ShipStation orders/shipments
- [x] Add automated hyperlink clicking to navigate order details
- [x] Implement screenshot capture for order pages and tracking info
- [x] Extract essential info from screenshots using AI/OCR
- [x] Attach screenshots as proof/documentation to cases
- [x] Create smart field mapping (ShipStation → Cases)
- [x] Implement auto-import with case creation
- [x] Add tracking status synchronization
- [x] Build scheduled sync with interval configuration
- [x] Add sync history and error logging
- [x] Create manual sync trigger button
- [x] Show real-time sync status and progress

### Specific USPS Adjustment Workflow
- [x] Navigate to https://ship14.shipstation.com/settings/carriers
- [x] Click 3-dots action menu and select "View Report"
- [x] Verify landing on https://or.stamps.com/ORReports/default2.aspx
- [x] Scan page for all "Adjustment ID" links
- [x] For each Adjustment ID link: click, wait for modal, screenshot, extract data
- [x] Extract fields: Tracking Number, Adj. Date, Carrier, Service, Weight, Dimensions, Adjustment Amount
- [x] Create case with extracted data and attach screenshot
- [x] Click "Close" button and continue to next adjustment
- [x] Handle pagination if adjustments span multiple pages


## AI Enhancement Features
- [x] Auto-categorize cases based on adjustment reason (Inaccurate weight, Wrong dimensions, etc.)
- [x] Prioritize cases by adjustment amount (High: >$10, Medium: $5-$10, Low: <$5)
- [x] Enhance case detail view with structured shipment details layout
- [x] Display tracking number, weight, dimensions, adjustment amount prominently
- [x] Create AI Activity Dashboard showing successful imports, failures, total adjustments
- [x] Add real-time "AI Thinking" panel showing reasoning and decision-making process
- [x] Show AI analysis: "Detected inaccurate weight → High priority → Creating case"
- [x] Display confidence scores for data extraction
- [x] Show AI decision tree for categorization logic

## Cases Page Integration
- [x] Add "Import from ShipStation" button on AllCases page header
- [x] Link button to ShipStation Auto-Import page
- [x] Add "Auto-Import" action in Cases submenu
- [x] Make browser automation triggerable from Cases page
- [ ] Show import status badge on Cases page during active sync


## Bug Fix - Application Not Working
- [ ] Diagnose specific issue preventing application from working
- [ ] Fix TypeScript errors in server/routers.ts (captureScreenshotProof, getCaseDocuments)
- [ ] Verify all routes are properly configured
- [ ] Test application functionality
- [ ] Ensure server starts without errors


### Bug Fix - Missing Import Cases Route
- [ ] Add /import route to App.tsx for Import Cases page
- [ ] Verify Import Cases page component exists
- [ ] Test navigation from sidebar to Import Cases page
- [ ] Ensure CSV upload functionality works


### Bug Fix - Missing Import Cases Route ✅ COMPLETED
- [x] Add /import route to App.tsx for Import Cases page
- [x] Verify Import Cases page component exists
- [x] Test navigation from sidebar to Import Cases page
- [x] Ensure CSV upload functionality works
- [x] Fixed path mismatch: Updated DashboardLayout.tsx from "/import" to "/import-cases"


### Add ShipStation Auto-Import to Navigation Menu
- [ ] Add "Import from ShipStation" link to Cases submenu in DashboardLayout
- [ ] Verify link appears in sidebar under Cases section
- [ ] Test navigation to /shipstation-auto-import page
- [ ] Ensure link is prominently displayed for easy access


### Fix Duplicate React Keys in ShipStation Auto-Import
- [ ] Find where timestamp keys are being duplicated in ShipStationAutoImport.tsx
- [ ] Replace duplicate keys with unique identifiers
- [ ] Verify no React key warnings in console
- [ ] Test page renders correctly without errors


### Stamps.com API Integration for Balance/Transaction Reports
- [ ] Create Stamps.com SOAP API client module
- [ ] Implement AuthenticateUser method
- [ ] Implement GetURL method with ReportsBalances URLType
- [ ] Add Stamps.com credentials to environment variables
- [ ] Update ShipStation Auto-Import to use GetURL for direct report access
- [ ] Test API authentication and URL retrieval
- [ ] Verify Balance and Transaction Report opens correctly


### Workflow Verification Tasks
- [ ] Verify screenshot capture and attachment in case detail page
- [ ] Verify dispute letter template exists and generates correctly
- [ ] Verify Gmail monitoring integration works
- [ ] Verify multi-account Google authentication for different email
- [ ] Test end-to-end workflow: screenshot → letter → email monitoring


### Multi-Account Gmail System
- [x] Create email_accounts table in database schema
- [x] Add email accounts settings page UI
- [x] Implement primary account selector checkbox
- [ ] Configure primary account: family@hmdrompt.com
- [ ] Configure secondary account: herve@catchthefever.com
- [ ] Add Gmail OAuth authentication for both accounts
- [ ] Update email sending to use configured primary account
- [ ] Test sending from both accounts

### Adjustment Complaint Workflow to ShipStation
- [x] Add "Send Complaint to ShipStation" button in case detail
- [x] Implement AI-powered email composition for support@shipstation.com
- [x] Include case details, adjustment ID in generated email
- [x] Track complaint status (draft, sending, sent, failed)
- [x] Create complaint_emails table for tracking
- [x] Add tRPC endpoints for generating and sending complaints
- [ ] Test end-to-end workflow

### Screenshot/Proof Attachment System
- [ ] Add file upload component to case detail page
- [ ] Create documents table for storing proof files
- [ ] Implement S3 upload for screenshots/PDFs
- [ ] Display attached proofs in case detail
- [ ] Allow multiple file attachments per case

### AI Dispute Letter Generation
- [ ] Create letter templates with company letterhead
- [ ] Implement AI letter generation using LLM
- [ ] Add Google Docs integration for template editing
- [ ] Generate PDF from letter template
- [ ] Add "Generate Dispute Letter" button in case detail
- [ ] Allow editing before sending

### Tube Certification Tracking
- [ ] Add tube certification field to cases
- [ ] Link certification documents to cases
- [ ] Add certification status tracking
- [ ] Display certification info in case detail

### Complete Menu & Navigation
- [ ] Verify all submenus are accessible
- [ ] Ensure all cards link to correct pages
- [ ] Test all workflow paths
- [ ] Add missing sub-pages

### Workflow Verification
- [ ] Test adjustment verification flow end-to-end
- [ ] Verify ShipStation import → Case creation → Complaint sending
- [ ] Test email monitoring → Auto-case creation
- [ ] Verify letter generation → PDF export → Email sending


## 🏭 AI-Powered Inventory Management System

### Database Schema Enhancement
- [x] Create products table (SKU, name, description, cost, price, category)
- [x] Create inventory_locations table (warehouse, shelf, bin locations)
- [x] Create inventory_stock table (product, location, quantity, reserved)
- [x] Create stock_movements table (in/out/adjustment/transfer tracking)
- [x] Add pricing history table for cost tracking
- [x] Add supplier performance tracking table
- [x] Add product analytics table (velocity, turnover, margin)
- [x] Enhance products with cost, price, margin, supplier fields
- [x] Add reorder calculations fields (lead time, safety stock)

### AI Analytics Engine
- [x] Create AI demand forecasting service
- [x] Implement reorder point calculator (AI-based)
- [x] Build shipping time predictor
- [x] Create profit margin analyzer
- [x] Implement dead stock identifier
- [x] Build sales velocity calculator
- [x] Create seasonal trend analyzer
- [x] Create comprehensive implementation roadmap

### Backend Implementation
- [ ] Add product CRUD helper functions to db.ts
- [ ] Add stock movement tracking with real-time updates
- [ ] Add inventory query functions (by location, low stock, etc.)
- [ ] Create tRPC inventory router with all endpoints
- [ ] Add barcode/SKU search functionality
- [ ] Implement real-time inventory valuation calculator
- [ ] Add supplier performance tracking functions
- [ ] Create order fulfillment location optimizer

### Frontend - Live Inventory Dashboard
- [ ] Create real-time inventory overview with live updates
- [ ] Show total inventory value (live calculation)
- [ ] Display inventory by location with drill-down
- [ ] Show low stock alerts with AI reorder suggestions
- [ ] Display recent stock movements timeline
- [ ] Add quick search by SKU/barcode
- [ ] Show top products by value/velocity
- [ ] Display dead stock warnings
- [ ] Add profit margin analytics cards
- [ ] Show reserved vs available quantities

### Frontend - Product Management
- [ ] Create products list page with advanced filters
- [ ] Add product detail page with analytics
- [ ] Show product velocity and turnover metrics
- [ ] Display profit margin and pricing history
- [ ] Implement add new product form with AI suggestions
- [ ] Add bulk import from CSV
- [ ] Add product image upload
- [ ] Show supplier information and lead times
- [ ] Display reorder point and quantity recommendations

### Frontend - Smart PO & Receiving
- [ ] Create PO list with status tracking
- [ ] Add AI-powered PO generation (auto-calculate quantities)
- [ ] Implement receiving workflow with barcode scanning
- [ ] Show expected vs actual delivery times
- [ ] Track variance (ordered vs received)
- [ ] Display supplier performance metrics
- [ ] Add quality control checkpoints
- [ ] Auto-update stock on receiving

### Frontend - Stock Management
- [ ] Create stock adjustment page with reason tracking
- [ ] Add stock transfer between locations
- [ ] Show real-time stock levels during transfer
- [ ] Add stock take/audit functionality
- [ ] Show complete stock movement history with filters

### Reports & Analytics
- [ ] Real-time inventory valuation dashboard
- [ ] Stock aging report with dead stock identification
- [ ] Turnover analysis by product/category
- [ ] Low stock report with AI reorder recommendations
- [ ] Movement history report with trends
- [ ] Supplier performance scorecard
- [ ] Profit margin analysis by product
- [ ] Sales velocity trends
- [ ] Demand forecasting reports

### Order Fulfillment Intelligence
- [ ] AI recommends optimal fulfillment location per order
- [ ] Show which warehouse has stock for each order
- [ ] Calculate shipping cost from each location
- [ ] Suggest split orders if needed
- [ ] Track order location and placement
- [ ] Real-time order fulfillment dashboard

### Dynamic Pricing Management
- [ ] Cost tracking with automatic margin calculation
- [ ] Pricing history and trend analysis
- [ ] Bulk pricing tier management
- [ ] Profit optimization suggestions
- [ ] Competitor price comparison (manual input)
- [ ] Price change impact simulator

### Integration
- [ ] Link products to orders with auto-deduction
- [ ] Reserve stock when order is placed
- [ ] Release reserved stock on order cancellation
- [ ] Auto-deduct stock on order fulfillment
- [ ] Link to cases for damaged inventory claims
- [ ] Sync with ShipStation for order tracking


## 🐛 USER-REPORTED BUGS (From Comprehensive Testing)

### Critical Routing Issues
- [x] Order detail pages return 404 when clicking order numbers (e.g., ORD-2024-001)
- [x] Need to create /orders/:orderId route and OrderDetail component
- [ ] Settings route incorrectly goes to /cases/settings causing "Invalid Case ID" error
- [ ] Need dedicated /settings route
- [x] Inventory Stock Levels page shows spinning placeholder, never resolves - FIXED: useAuth import was already present
- [x] Inventory Products page shows spinning placeholder, never resolves - FIXED: useAuth import was already present
- [x] Receiving page returns 404 error - FIXED: route exists, navigation link was pointing to wrong path
- [x] Need to create /inventory/receiving route and component - route already exists

### Missing Functionality
- [ ] Import Orders button not wired - needs to import from integrated channels and deduct stock
- [ ] Export Orders button not wired - needs to output orders to CSV/ERP
- [ ] New Order button not wired - needs order creation form with SKU lookup and customer selection
- [ ] Purchase Order cards not clickable - need PO detail page
- [ ] PO detail page should show: edit status, view items, create receipts, link to vendors

### Orders Module Enhancements Needed
- [ ] Order detail page should display: line items, status history, shipment info, inventory deductions
- [ ] Order creation form with SKU lookup
- [ ] Customer selection in order form
- [ ] Order import from integrated channels
- [ ] Order export to CSV/ERP formats
- [ ] Stock deduction on order import

### Inventory Module Missing Features
- [ ] Stock Levels view with current inventory counts per SKU and warehouse
- [ ] Stock adjustment functionality
- [ ] Product catalog management (SKU creation, variations, bundles)
- [ ] Receiving workflow to receive POs into stock
- [ ] Lot/bin assignment during receiving
- [ ] Kits/bundles support
- [ ] Reserved stock tracking
- [ ] Stock transfers between warehouses
- [ ] Low-stock alerts system
- [ ] Multi-channel inventory sync

### Reports Module Enhancements
- [ ] Weekly Reports page needs actual content (currently placeholder)
- [ ] Performance Reports page needs actual content (currently placeholder)
- [ ] Add inventory valuation report
- [ ] Add order throughput report
- [ ] Add low-stock items report
- [ ] Add vendor performance report

### CRM Module Enhancements
- [ ] Link contacts/companies to orders
- [ ] Link contacts/companies to purchase orders
- [ ] Link contacts/companies to cases

### Intelligence Module
- [ ] Brand Intelligence module shows "under development" message
- [ ] Implement Brand Intelligence analytics
- [ ] Add product/brand performance tracking
- [ ] Add customer sentiment analysis
- [ ] Add market trends analysis

### Settings Module Missing
- [ ] Create dedicated Settings page at /settings
- [ ] Add integration configuration options
- [ ] Add user roles management
- [ ] Add warehouse definitions
- [ ] Add channel connections settings
- [ ] Add inventory behavior settings (out-of-stock rules)

### UI/UX Issues
- [ ] Error notifications show "x errors" toast but clicking reveals nothing
- [ ] Need to surface actual error logs for debugging
- [ ] Publishing overlay appeared unexpectedly during testing
- [ ] Ensure publishing modal only appears when intentionally triggered
- [ ] Fix duplicate/conflicting routes causing blank content

### Purchase Orders Enhancements
- [ ] Make PO cards clickable
- [ ] Create PO detail page component
- [ ] Add PO status editing
- [ ] Add PO items view
- [ ] Add receipt creation from PO
- [ ] Add vendor linking


## 🎯 CURRENT WORK: Stock Levels Page Implementation

### Stock Levels Page Requirements
- [x] Create dedicated StockLevels.tsx page component
- [x] Display inventory counts per SKU with columns: SKU, Product Name, Warehouse, On Hand, Available, Reserved, On Order
- [x] Add search/filter functionality (by SKU, product name, warehouse, stock status)
- [x] Implement low-stock alerts with visual indicators
- [x] Add stock adjustment dialog with reason codes
- [ ] Show stock movement history per SKU (placeholder button added, needs implementation)
- [ ] Add bulk actions (export, adjust multiple items) - export/import buttons added, needs backend
- [x] Update navigation to point Stock Levels to dedicated page instead of InventoryDashboard
- [x] Add route /inventory/stock-levels to App.tsx
- [ ] Implement tRPC endpoint for stock levels data if not exists (currently using mock data)


## 🎯 CURRENT WORK: Cases Module Enhancements

### Note Management
- [x] Add edit functionality for case notes
- [x] Add delete functionality for case notes
- [ ] Add user tagging in notes (@username) - TODO: needs backend support
- [ ] Add note edit history/audit trail - TODO: needs backend support

### Activity Timeline
- [x] Make activity timeline live/real-time for all activities (auto-refresh every 10s)
- [x] Add auto-refresh for timeline updates
- [x] Add manual refresh button
- [ ] Show typing indicators when users are adding notes - TODO: needs WebSocket
- [ ] Add real-time notifications for case updates - TODO: needs WebSocket

### Letter Generation
- [x] Make letter generation dialog scrollable (max-h-[90vh] with overflow-y-auto)
- [x] Add verification/preview step before sending complaint
- [x] Add "Review & Send" confirmation dialog
- [x] Show preview of email before final send

### Case Naming & Organization
- [x] Add case rename functionality with edit button in header
- [ ] Implement logical case naming based on case nature (damage, loss, delay, etc.) - TODO: needs backend logic
- [ ] Auto-generate case names from: carrier + issue type + tracking number - TODO: needs backend
- [ ] Add case naming templates - TODO: needs backend

### Evidence Management
- [x] Add evidence upload button to case detail header
- [x] Add screenshot capture feature dialog
- [ ] Integrate screenshot as evidence automatically - TODO: needs backend API
- [ ] Add evidence gallery/viewer in case detail - TODO: needs backend
- [ ] Support multiple evidence types (images, PDFs, documents) - TODO: needs backend

### AI Integration
- [x] Add AI case review dialog with mock assessment
- [x] Implement AI recommendations UI
- [x] Add AI-powered case analysis display (evidence quality, likelihood of success)
- [x] Add AI suggestion for optimal resolution strategy
- [ ] Connect to real AI backend - TODO: needs LLM integration


## 🎯 IMMEDIATE: Wire Evidence Upload Functionality

- [ ] Create file input for evidence upload
- [ ] Implement screenshot capture from tracking URL
- [ ] Add Evidence card section to case detail page
- [ ] Display uploaded evidence in a gallery/grid
- [ ] Store evidence metadata in database
- [ ] Upload files to S3 storage
- [ ] Add delete evidence functionality


## 🎯 IMMEDIATE: Add Table Sorting

- [x] Add sortable column headers to cases table
- [x] Implement sort by claim amount (low to high, high to low)
- [x] Implement sort by created date
- [x] Implement sort by priority
- [x] Implement sort by status
- [x] Add visual indicators (up/down arrows) for active sort


## 🎯 IMMEDIATE: Enhanced Case Data & Search

### Customer & Order Integration
- [x] Add customer name field to cases
- [x] Add customer address fields (shipping & billing)
- [x] Add order number link to cases
- [x] Add order date to cases
- [x] Add all ecommerce data fields (SKU, product name, quantity, price)
- [x] Update database schema with new fields
- [ ] Display customer info in case detail page
- [ ] Display order info in case detail page

### Enhanced Search
- [ ] Update search to query customer name
- [ ] Update search to query customer address
- [ ] Update search to query order number
- [ ] Update search to query product SKU
- [ ] Update search to query tracking number
- [ ] Implement relevance scoring for search results
- [ ] Show search result highlights
- [ ] Add "quick search" autocomplete dropdown


## 🎯 CURRENT WORK: HellcatAI Theme & UI Redesign

### Theme Implementation
- [ ] Create HellcatAI theme with dark slate background (#1e293b, #0f172a)
- [ ] Use green accent color (#10b981) for primary actions and highlights
- [ ] Update CSS variables in index.css for HellcatAI theme
- [ ] Add theme switcher in Settings page
- [ ] Make theme persistent in localStorage
- [ ] Update sidebar, header, and navigation colors to match theme

### Case Detail Page Redesign
- [ ] Redesign with card-based layout (3-column grid)
- [ ] Add Tracking Information card (tracking ID, carrier, service type, capture proof button)
- [ ] Add Financial Details card (original amount, adjusted amount, claimed amount, recovered amount)
- [ ] Add Dimensions card (actual dimensions, carrier stated dimensions, size mismatch warning)
- [ ] Add AI Expert Review section at bottom
- [ ] Style buttons to match green theme (Preview PDF, Generate Word, Generate AI)
- [ ] Add DRAFT badge to case number
- [ ] Add back arrow navigation

### Missing Case Fields
- [ ] Add serviceType field to cases table
- [ ] Add actualDimensions field (length x width x height)
- [ ] Add carrierStatedDimensions field
- [ ] Add dimensionsMismatch boolean field
- [ ] Add closestTubeSize field
- [ ] Add dimensionDifference field
- [ ] Update case detail UI to display all new fields

### Quick View Feature
- [ ] Add eye icon column between case number and status in AllCases table
- [ ] Implement hover preview card showing key case info
- [ ] Style preview card with dark background and green accents
- [ ] Show tracking, financial summary, and status in preview
- [ ] Position preview card to not overlap table

### Flyover Effects
- [ ] Add subtle hover effect on case table rows (trading platform style)
- [ ] Implement smooth transition on hover (background color change)
- [ ] Add border-left accent color on hover
- [ ] Ensure hover doesn't interfere with quick view



## 🐛 URGENT FIXES

### Badge Text Contrast
- [x] Fix status badge text contrast (changed from text-*-300 to text-*-100 for better contrast)
- [x] Ensure all badges use dark text on light backgrounds or light text on dark backgrounds
- [x] Update Badge component styling for better accessibility

### Settings Theme Selector
- [x] Add HellcatAI theme option to Settings page theme dropdown
- [x] Update Settings page to show all available themes (System, HellcatAI, Blue, Dark Gray, Night, Light)
- [x] Ensure theme selection persists and applies correctly



## 🎯 CURRENT: Flyover Row Effect

### Trading Platform-Style Hover Effect
- [x] Add subtle background color change on row hover (bg-accent/5)
- [x] Add left border accent on hover (4px green primary color)
- [x] Implement smooth transition animation (200ms duration)
- [x] Add subtle shadow/glow effect (green glow with 15px blur)
- [x] Ensure effect works with all themes (uses semantic color tokens)
- [x] Test hover effect doesn't interfere with clickable elements (cursor-pointer added)



## 🎯 COMPREHENSIVE CASE TABLE ENHANCEMENTS

### Quick View Column
- [ ] Add new column between checkbox and case number with eye icon
- [ ] Implement hover trigger on eye icon
- [ ] Create preview card component showing case summary
- [ ] Display key info in preview: tracking, carrier, claim amount, status, priority, description
- [ ] Position preview card to avoid viewport overflow
- [ ] Add smooth fade-in/out animation for preview card
- [ ] Ensure preview doesn't block other interactions

### Pulsing Status Animation
- [ ] Detect newly created cases (created within last 24 hours)
- [ ] Detect recently updated cases (updated within last hour)
- [ ] Add subtle pulsing animation to status badge for new/updated cases
- [ ] Use CSS keyframes for smooth pulse effect
- [ ] Ensure animation doesn't distract from content
- [ ] Stop pulsing after case is viewed/acknowledged

### Last Updated Tooltip
- [ ] Add Tooltip component to table rows
- [ ] Calculate and format relative time (e.g., "Updated 5 minutes ago")
- [ ] Display tooltip on row hover
- [ ] Position tooltip near cursor or row
- [ ] Include exact timestamp in tooltip
- [ ] Ensure tooltip doesn't interfere with other hover effects

### Case Detail Card Layout
- [ ] Redesign CaseDetail page with card-based sections
- [ ] Create Tracking Information card (tracking ID, carrier, service type, capture proof button)
- [ ] Create Financial Details card (original, adjusted, claimed, recovered amounts)
- [ ] Create Dimensions card (actual vs carrier stated, mismatch detection, tube size)
- [ ] Add AI Expert Review section with generate button
- [ ] Ensure all existing functionality remains intact
- [ ] Match HellcatAI theme styling


## CRITICAL BUG - Theme Not Applying

- [ ] Theme selection in Settings dropdown doesn't apply visually (stays on blue theme)
- [x] Add "Apply Changes" button to Settings page for theme changes
- [x] Add success/error toast feedback when theme is applied
- [x] Fix ThemeContext to apply theme changes immediately (added mount effect + change effect)
- [ ] Test all 6 themes (System, HellcatAI, Blue, Dark Gray, Night, Light)

## ShipStation API Integration

- [x] Request ShipStation API Key and API Secret via secrets management
- [x] Create server/integrations/shipstation.ts module
- [x] Add ShipStation settings section to Settings page
- [x] Implement connection test endpoint
- [ ] Add order sync functionality
- [ ] Add shipment tracking functionality
- [ ] Display ShipStation connection status in Settings

## Orders Page Enhancement

- [x] Analyze current orders database schema
- [x] Create ShipStation order sync endpoint
- [x] Build order sync UI with "Sync from ShipStation" button
- [x] Display all order fields (channels, customer info, items, totals)
- [x] Add filtering by channel, status, source
- [x] Add search by order number, customer name
- [x] Display shipment tracking information
- [ ] Match shipments to orders (tracking numbers, carrier info) - needs shipment sync
- [ ] Show order-to-case linkage if exists - needs case linking UI

## Shipment-to-Order Matching

- [x] Create ShipStation shipment sync function with intelligent matching
- [x] Fetch shipments from ShipStation API
- [x] Match shipments to orders using 7 strategies (order number, external ID, order key, notes, customer+date, name+date, tracking)
- [x] Update orders with tracking number, carrier, service, ship date
- [x] Display shipment status in Orders table with carrier badges
- [x] Add "Match Shipments" button to Orders page
- [x] Show carrier code and ship date in tracking column
- [ ] Add tracking link to carrier website (future enhancement)
- [ ] Add carrier logos/icons (future enhancement)

## Inventory Sync from ShipStation

- [x] Create ShipStation inventory sync function
- [x] Fetch products from ShipStation API
- [x] Fetch warehouse inventory levels for each product
- [x] Match inventory to products by SKU
- [x] Update products table with quantities, cost, price, margin, warehouse info
- [x] Display inventory levels in Inventory page with stats cards
- [x] Show warehouse breakdown for each product (up to 2 warehouses visible)
- [x] Add low stock alerts with color-coded badges (out of stock, low, medium, in stock)
- [x] Add "Sync from ShipStation" button to Inventory page

## Single Order Import Test

- [ ] Create endpoint to import single recent order from ShipStation
- [ ] Test importing one order from today
- [ ] Verify order displays correctly in Orders page with all fields
- [ ] Check customer info, items, totals, channel, status

## Vite HMR Websocket Error Fix

- [x] Configure Vite HMR to work with proxy environment
- [x] Update vite.config.ts with proper websocket settings (wss protocol, correct host, port 443)
- [x] Test HMR connection after restart

## ShipStation Client Configuration Error

- [x] Debug why ShipStation client shows "not configured" error
- [x] Check environment variable names (Shipstation_API_PK, Shipstation_API_Secret)
- [x] Add ShipStation credentials to ENV object in server/_core/env.ts
- [x] Update createShipStationClient() to use ENV object
- [ ] Test ShipStation connection after fix (user needs to test)

## Test ShipStation Sync

- [x] Create test endpoint to trigger sync programmatically (/api/test-sync)
- [x] Create diagnostic endpoint to check environment variables (/api/check-env)
- [x] Execute sync and capture detailed results
- [x] Report success/failure - RESULT: Environment variables not injected in dev, need deployment


## Orders Page Error Fix

- [x] Check server logs for tRPC errors
- [x] Identify failing endpoint on Orders page
- [x] Fix server-side error (resolved after sandbox reset)
- [x] Test Orders page loads correctly


## ShipStation API Testing

- [x] Verify API credentials are loaded from secrets
- [x] Test orders sync endpoint (2,039 orders found)
- [x] Test inventory sync endpoint (271 products found)
- [x] Test shipments sync endpoint (6 stores connected)
- [x] Fix any API integration issues (API working correctly)
- [x] Document API response handling
