# SMB Setup Guide: Premium AI Agent Team

**For Small-Medium Business Clients in the European Union**

This guide helps you quickly deploy and leverage the full agent team for your business operations. Whether you're using these internally or delivering services to clients, this guide ensures professional, compliant, and effective implementation.

## 📋 Table of Contents

1. [Quick Start (5 Minutes)](#quick-start)
2. [Installation for Claude Code](#installation)
3. [Understanding Your Agent Team](#agent-team)
4. [Common SMB Use Cases](#use-cases)
5. [EU Compliance & Data Privacy](#eu-compliance)
6. [Best Practices for SMBs](#best-practices)
7. [Service Delivery Model](#service-delivery)
8. [Troubleshooting](#troubleshooting)

---

## Quick Start

### What This Is

This is a **commercial-grade collection of 38 specialized AI agents** designed to accelerate every aspect of software development and business operations. Think of it as a full development studio team - on-demand, instantly available, working in 6-day sprints.

### Who It's For

- **Internal Teams**: SMBs looking to 10x their development velocity
- **Service Providers**: Agencies offering retainer-based development services
- **Consultants**: Technical advisors helping clients build and scale products
- **Founders**: Solo founders who need a full team without the overhead

### What Makes It Different

- ✅ **Production-Ready**: Tested, validated, enterprise-quality agents
- ✅ **EU-Compliant**: Built with GDPR and EU regulations in mind
- ✅ **SMB-Optimized**: Designed for resource-constrained rapid development
- ✅ **Validation Tools**: Quality control scripts ensure consistency
- ✅ **6-Day Sprint Model**: Optimized for quick iteration and shipping

---

## Installation

### Prerequisites

- Claude Code installed and configured
- Access to `~/.claude/agents/` directory
- Basic command line familiarity

### Step 1: Download the Repository

```bash
git clone https://github.com/contains-studio/agents.git
cd agents
```

### Step 2: Install to Claude Code

```bash
# Copy all agent files to Claude Code agents directory
cp -r bonus design engineering marketing product project-management studio-operations testing ~/.claude/agents/

# Verify installation
ls -la ~/.claude/agents/
```

### Step 3: Verify Installation

```bash
# Install validation dependencies
npm install

# Run validation to ensure all agents are properly configured
npm run validate
```

You should see:
```
✅ ALL AGENTS PASSED VALIDATION

✅ Passed: 37
❌ Failed: 0
```

### Step 4: Restart Claude Code

Restart Claude Code to load the new agents:

```bash
# If using CLI
claude restart

# If using IDE extension, restart your editor
```

---

## Agent Team

### Organization Structure

Your agent team is organized like a real development studio:

```
Engineering (7 agents)
├── ai-engineer           # AI/ML feature integration
├── backend-architect     # API and server design
├── devops-automator      # Deployment and automation
├── frontend-developer    # UI implementation
├── mobile-app-builder    # iOS/Android apps
├── rapid-prototyper      # MVP development
└── test-writer-fixer     # Testing and QA

Product (3 agents)
├── feedback-synthesizer  # User research analysis
├── sprint-prioritizer    # 6-day sprint planning
└── trend-researcher      # Market opportunity identification

Marketing (7 agents)
├── app-store-optimizer   # ASO for mobile apps
├── content-creator       # Multi-platform content
├── growth-hacker         # Viral loop design
├── instagram-curator     # Visual content strategy
├── reddit-community-builder # Authentic community engagement
├── tiktok-strategist     # Short-form video strategy
└── twitter-engager       # Real-time social engagement

Design (5 agents)
├── brand-guardian        # Brand consistency
├── ui-designer           # Interface design
├── ux-researcher         # User research
├── visual-storyteller    # Visual content
└── whimsy-injector       # Delightful UX details

Project Management (3 agents)
├── experiment-tracker    # Feature flag management
├── project-shipper       # Launch coordination
└── studio-producer       # Team coordination

Studio Operations (5 agents)
├── analytics-reporter    # Data insights
├── finance-tracker       # Budget and profitability
├── infrastructure-maintainer # System scaling
├── legal-compliance-checker # EU compliance
└── support-responder     # Customer support

Testing (5 agents)
├── api-tester           # API testing
├── performance-benchmarker # Speed optimization
├── test-results-analyzer # Test debugging
├── tool-evaluator       # Tool selection
└── workflow-optimizer   # Process improvement

Bonus (2 agents)
├── joker               # Team morale & UX humor
└── studio-coach        # Agent coordination
```

### How Agents Work

Agents are **automatically triggered** based on your requests:

```
You: "We need to build a meditation tracking app"
→ rapid-prototyper activates

You: "Our Instagram isn't getting engagement"
→ instagram-curator activates

You: "The app is slow"
→ performance-benchmarker activates
```

You can also **explicitly request** agents:

```
You: "Use the growth-hacker agent to design a viral loop"
You: "I need the legal-compliance-checker for GDPR review"
```

---

## Use Cases

### Use Case 1: MVP Development (Week 1-2)

**Scenario**: Solo founder needs to build and launch an MVP quickly

**Agents Used**:
1. **trend-researcher**: Validate market opportunity
2. **rapid-prototyper**: Build core functionality
3. **ui-designer**: Create beautiful interfaces
4. **test-writer-fixer**: Ensure quality
5. **app-store-optimizer**: Prepare for launch
6. **project-shipper**: Coordinate launch

**Outcome**: Ship production-ready MVP in 6-12 days

---

### Use Case 2: Client Retainer Project

**Scenario**: Agency managing ongoing development for SMB client

**Agents Used**:
1. **sprint-prioritizer**: Plan bi-weekly sprints
2. **feedback-synthesizer**: Process client feedback
3. **backend-architect**: Scale API infrastructure
4. **devops-automator**: Automate deployments
5. **studio-producer**: Coordinate work
6. **analytics-reporter**: Monthly performance reports

**Outcome**: Predictable, high-quality delivery with clear progress tracking

---

### Use Case 3: Growth Marketing Campaign

**Scenario**: SaaS company needs to scale user acquisition

**Agents Used**:
1. **growth-hacker**: Design acquisition funnel
2. **content-creator**: Produce blog/video content
3. **tiktok-strategist**: Create viral video strategy
4. **reddit-community-builder**: Build authentic community
5. **twitter-engager**: Drive conversations
6. **analytics-reporter**: Track campaign performance

**Outcome**: Multi-channel growth strategy executed in parallel

---

### Use Case 4: Technical Debt Reduction

**Scenario**: Team needs to improve code quality and performance

**Agents Used**:
1. **test-results-analyzer**: Identify test gaps
2. **performance-benchmarker**: Find bottlenecks
3. **workflow-optimizer**: Improve CI/CD
4. **test-writer-fixer**: Increase coverage
5. **infrastructure-maintainer**: Optimize hosting costs

**Outcome**: Faster, more reliable application with lower costs

---

### Use Case 5: EU Market Expansion

**Scenario**: US company expanding to European market

**Agents Used**:
1. **legal-compliance-checker**: GDPR compliance audit
2. **app-store-optimizer**: Localize app store listings
3. **content-creator**: Create EU-specific content
4. **support-responder**: Set up multilingual support
5. **finance-tracker**: Track regional profitability

**Outcome**: Compliant, localized launch in EU markets

---

## EU Compliance

### GDPR Considerations

When using these agents for EU businesses or EU customers, consider:

#### Data Processing
- **AI Processing**: Claude Code processes code and content but doesn't store long-term
- **Client Code**: Agent operations on client code happen locally
- **No External Sharing**: Agents don't send data to third parties
- **Audit Logs**: Claude Code maintains operation logs

#### Best Practices
1. **Inform Clients**: Disclose AI usage in service agreements
2. **Data Minimization**: Only process necessary code/content
3. **Local Processing**: Use agents on local development environments when possible
4. **Client Consent**: Get explicit consent for AI-assisted development
5. **Documentation**: Maintain records of AI processing activities

### legal-compliance-checker Agent

For specific GDPR compliance questions, use the `legal-compliance-checker` agent:

```
You: "Use legal-compliance-checker to review our user authentication flow for GDPR compliance"

You: "I need legal-compliance-checker to audit our data retention policies"
```

### EU-Specific Regulations

The agent team is designed with EU business practices in mind:

- **GDPR**: Data privacy and user rights
- **DSA**: Digital services transparency
- **Cookie Law**: Consent management
- **E-Privacy**: Electronic communications
- **Consumer Rights**: EU consumer protection

---

## Best Practices

### 1. Start with Sprint Planning

Always begin projects with **sprint-prioritizer**:

```
You: "Use sprint-prioritizer to help me plan the next 6 days of work"
```

This ensures:
- Clear priorities
- Realistic scope
- Defined deliverables
- Progress tracking

### 2. Use Multiple Agents Per Sprint

Don't rely on single agents. Coordinate multiple agents:

```
Day 1-2: sprint-prioritizer + backend-architect
Day 3-4: frontend-developer + ui-designer
Day 5-6: test-writer-fixer + project-shipper
```

### 3. Document Agent Decisions

Create documentation of agent recommendations:

```markdown
## Sprint 3 - Agent Decisions

**backend-architect** recommended:
- PostgreSQL for user data
- Redis for caching
- REST API with rate limiting

**devops-automator** configured:
- GitHub Actions CI/CD
- Staging + production environments
- Automated database backups
```

### 4. Validate Agent Output

Always review and test agent-generated code:

```bash
# Run validation after major agent work
npm run validate

# Run tests
npm test

# Code review
git diff
```

### 5. Track Agent ROI

Measure agent impact on your business:

- **Development Velocity**: Features shipped per sprint
- **Code Quality**: Test coverage, bug rates
- **Client Satisfaction**: Feedback scores
- **Profitability**: Revenue per hour worked

---

## Service Delivery

### Retainer Model Template

**Recommended Structure for SMB Clients**:

#### Setup Phase (Week 0)
- **Cost**: €2,500 - €5,000 one-time
- **Activities**:
  - Codebase audit (using testing agents)
  - Infrastructure assessment (infrastructure-maintainer)
  - Strategy session (sprint-prioritizer)
  - Tool setup (workflow-optimizer)
  - Success metrics definition (analytics-reporter)

#### Retainer Phase (Ongoing)
- **Cost**: €3,000 - €10,000/month
- **Included**:
  - 2 sprints per month (6 days each)
  - Unlimited agent consultations
  - Weekly progress reports
  - Monthly strategy sessions
  - 24/7 support (support-responder)

#### Sprint Deliverables
Each 6-day sprint includes:
- **Day 1**: Sprint planning with sprint-prioritizer
- **Days 2-5**: Development with relevant agents
- **Day 6**: Testing, review, deployment
- **End of Sprint**: Demo + retrospective

### Pricing Tiers

**Starter** (€3,000/month)
- 1 sprint per month
- Core engineering agents
- Basic support
- Monthly reports

**Professional** (€6,000/month)
- 2 sprints per month
- Full agent team access
- Priority support
- Bi-weekly reports

**Enterprise** (€10,000+/month)
- Unlimited sprints
- Dedicated coordination
- Daily standups
- Real-time reporting
- Custom agent development

### Client Onboarding Checklist

- [ ] Sign service agreement (include AI disclosure)
- [ ] Grant repository access
- [ ] Set up communication channels (Slack, email)
- [ ] Run initial codebase audit (validation script)
- [ ] Define success metrics (analytics-reporter)
- [ ] Schedule kickoff sprint planning
- [ ] Configure CI/CD (devops-automator)
- [ ] Set up monitoring (infrastructure-maintainer)

---

## Troubleshooting

### Problem: Agents Not Triggering

**Symptoms**: Describing a task but agent doesn't activate

**Solutions**:
1. Be more specific in your request
2. Explicitly name the agent: "Use the [agent-name] agent to..."
3. Restart Claude Code
4. Verify agent installation: `ls ~/.claude/agents/`

### Problem: Validation Failures

**Symptoms**: `npm run validate` shows failures

**Solutions**:
1. Check error messages for specific issues
2. Review agent files for YAML formatting
3. Ensure all required fields present
4. Run validation frequently during development

### Problem: Agent Recommendations Conflict

**Symptoms**: Different agents suggest different approaches

**Solutions**:
1. Use **studio-coach** to coordinate agents
2. Ask for explicit comparison: "Compare recommendations from backend-architect and devops-automator"
3. Document trade-offs and make informed decision
4. Validate decision with **tool-evaluator** agent

### Problem: EU Compliance Concerns

**Symptoms**: Client asks about GDPR, data privacy

**Solutions**:
1. Use **legal-compliance-checker** agent
2. Document AI usage in service agreements
3. Process data locally when possible
4. Maintain audit logs of AI operations
5. Get client consent for AI-assisted development

---

## Next Steps

### For Internal Use

1. **Run Audit**: Use validation script to assess current projects
2. **Train Team**: Familiarize team with agent capabilities
3. **Pilot Sprint**: Run one 6-day sprint using agents
4. **Measure Impact**: Track velocity improvements
5. **Scale Usage**: Expand to more projects

### For Service Delivery

1. **Create Proposals**: Use this guide to build service offerings
2. **Set Pricing**: Calibrate based on your market
3. **Legal Review**: Have service agreements reviewed
4. **Pilot Client**: Start with one trusted client
5. **Iterate**: Refine process based on results

### For Long-Term Success

1. **Contribute**: Improve agents based on real-world usage
2. **Document**: Build your own playbooks and patterns
3. **Automate**: Create custom workflows combining agents
4. **Share**: Contribute learnings back to community
5. **Scale**: Grow your service offerings with confidence

---

## Support & Community

**Questions?**
- Review agent documentation in each `.md` file
- Check validation output: `npm run validate`
- Read Claude Code docs: https://docs.anthropic.com/claude-code

**Issues?**
- File issues in the repository
- Contribute improvements via pull requests
- Share success stories with the community

**Updates?**
- Pull latest changes regularly: `git pull origin main`
- Review CHANGELOG for new agents and improvements
- Test updates in development before production

---

## Legal Disclaimer

This agent team is provided "as-is" for use in software development. When offering services to clients:

1. Disclose AI usage in service agreements
2. Comply with relevant EU regulations (GDPR, DSA, etc.)
3. Obtain appropriate consents for data processing
4. Maintain professional liability insurance
5. Consult legal counsel for specific situations

**Note**: These agents provide recommendations and assistance but don't replace professional legal, financial, or security expertise. Always validate critical decisions with appropriate human experts.

---

*Built for European SMBs who move fast and ship quality. Questions? Improvements? Contributions welcome.*
