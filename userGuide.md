# Hellcat Intelligence Platform - User Guide

## Website Information

**Purpose:** The Hellcat Intelligence Platform provides comprehensive business intelligence through AI-powered lead mining, competitor monitoring, people intelligence, and document analysis. Users can discover qualified leads, track competitor activities, research industry contacts, and gather strategic insights automatically.

**Access:** Login required via Manus authentication

---

## Powered by Manus

The Hellcat Intelligence Platform leverages cutting-edge technology to deliver enterprise-grade intelligence capabilities.

**Technology Stack:**
- **Frontend:** React 19 with TypeScript, providing a responsive and intuitive user interface
- **Backend:** Node.js with Express and tRPC for type-safe API communication
- **Database:** MySQL/TiDB for reliable data storage with optimized indexing
- **AI Engine:** OpenAI GPT integration for intelligent analysis, scoring, and insights
- **Web Intelligence:** Puppeteer-based scraping with anti-detection measures
- **Authentication:** Secure Manus OAuth with role-based access control
- **Deployment:** Auto-scaling infrastructure with global CDN for optimal performance

This platform combines the strategic planning of senior software architects with innovative intelligence gathering techniques to provide unparalleled business insights.

---

## Using Your Website

### Dashboard Overview

After logging in, you arrive at the Intelligence Dashboard showing key metrics across all modules. The dashboard displays active leads count, competitors being monitored, unread alerts, and intelligence reports generated. Click any stat card to navigate directly to that module.

### Lead Mining

Navigate to "Leads" from the sidebar to access the lead management interface. Click "Add Lead" to manually enter a new prospect with source information, contact details, and notes. Once added, click "Analyze" next to any lead to trigger AI-powered scoring. The system evaluates lead quality based on available information and assigns a score from 0-100 with detailed reasoning. Leads display their current status (new, qualified, contacted, converted, or rejected) and can be filtered accordingly.

### People Intelligence

Access the "People" section to search the industry "who's who" database. Enter a name or job title in the search bar and click "Search" to find industry leaders and decision makers. Each profile shows current position, location, biography, and AI-generated background analysis when available. LinkedIn integration allows syncing of professional profiles for enhanced intelligence.

### Competitor Monitoring

The "Competitors" page lists all organizations being actively monitored. Each competitor entry displays their website and monitoring status. The system can automatically detect changes to competitor websites and generate alerts when significant updates occur. Priority levels (low, medium, high, critical) help focus attention on the most important competitors.

### Company Intelligence

Use the "Companies" search to find detailed information about organizations. Search by company name or domain to access comprehensive profiles including industry classification, company size, location, and AI-generated summaries. The enrichment feature can automatically gather and analyze data from company websites.

### Monitoring & Alerts

The "Monitoring" section shows scheduled intelligence gathering jobs and recent alerts. Monitoring jobs run automatically based on configured schedules (daily, weekly, etc.) to continuously gather intelligence. Alerts appear when the system detects significant events like competitor changes, new leads, or LinkedIn profile updates. Click alerts to mark them as read.

---

## Managing Your Website

### Settings Panel

Access the Settings panel from the Management UI (right sidebar) to configure your platform. The General section allows customization of the website title and logo. Use the Secrets section to view and manage API keys and credentials securely.

### Database Management

The Database panel in the Management UI provides direct access to all intelligence data tables. You can view, add, edit, and delete records across leads, companies, people, competitors, and other entities. Connection information for external database tools is available in the bottom-left settings.

### Dashboard Analytics

After publishing your site, the Dashboard panel shows visitor analytics including unique visitors (UV) and page views (PV). Use visibility controls to make your intelligence platform public or keep it private for internal team use only.

### Code Access

The Code panel displays your project's file structure and allows downloading all source files. This is useful for backup purposes or if you need to review the implementation details.

---

## Next Steps

Talk to Manus AI anytime to request changes or add features. You can enhance the platform with additional intelligence sources, custom scraping configurations, advanced AI analysis workflows, or integration with external tools and APIs.

The lead mining and competitor monitoring capabilities are ready to provide immediate value. Start by adding your first leads and competitors to begin gathering strategic intelligence automatically.
