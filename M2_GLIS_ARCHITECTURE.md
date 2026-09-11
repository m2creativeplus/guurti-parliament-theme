# Current Gap Assessment — guurti-parliament-theme

The repository is substantially beyond a basic parliamentary website mock-up. It already contains routes for committees, documents, events, citizen engagement, research, international engagement, members, speeches, strategic planning, accessibility, digital transformation, parliamentary statistics, and search. It also contains both a Next.js application and a WordPress theme.

However, compared with the uploaded IPU, UNDP, parliamentary-communications, digitisation, and international-parliament benchmarks, the principal gap is not the number of pages. It is the transition from a sophisticated presentation/prototype layer into a verified, authoritative institutional parliamentary information system.

## 1. Executive gap matrix

| Area | Current repository | International benchmark | Gap |
|---|---|---|---|
| Institutional identity | Strong | Parliament-specific identity system | Medium |
| Navigation / UX | Strong | IPU website principles | Medium |
| Accessibility | Accessibility page + toolbar | Accessibility embedded throughout service | Medium–High |
| Multilingual | Language-toggle infrastructure | Full multilingual parliamentary information | High |
| Members | Member pages/components exist | Verified official member registry | High |
| Committees | Committee interface exists | Official committee records, membership, agendas, reports | Critical |
| Legislation | Bill components exist | Authoritative legislative lifecycle/database | Critical |
| Voting | Voting UI/components exist | Verified votes linked to proceedings and members | Critical |
| Hansard/proceedings | Not evident as authoritative data system | Searchable proceedings/Hansard | Critical |
| Documents | Documents route exists | Permanent parliamentary document repository | Critical |
| Archive | Digital-archive concept exists | Preservation + metadata + digitisation lifecycle | Critical |
| Public participation | Citizen-engagement route exists | Structured consultation/petitions/submissions workflow | High |
| Search | Dedicated search route exists | Cross-parliament semantic/document search | High |
| Live proceedings | Not demonstrated as production system | Live broadcast + archive | High |
| Open data/API | Some APIs exist | Machine-readable parliamentary data | Critical |
| Communications | News/events/gallery/speeches | Integrated institutional communications strategy | High |
| Social media | UI capability | Strategy, governance, moderation, analytics | High |
| Institutional analytics | Extensive dashboard concepts | Evidence-based public reporting | Medium–High |
| Donor/partnership portal | Very extensive | Institutional partnership transparency | Medium |
| Cybersecurity/governance | Not sufficiently demonstrated | Production parliamentary security architecture | Critical |
| Content governance | Not demonstrated | Official publishing/approval/version control | Critical |
| Data provenance | Weak | Every parliamentary record authoritative and traceable | Critical |

## 2. The biggest structural problem
The repository currently mixes three different products:
1. Public parliamentary website
2. Institutional parliamentary information system
3. Strategic intelligence / development dashboard

Those should be separated architecturally.
The repository contains extensive analytical and donor functionality — for example dashboards, funding distributions, donor tracking, partnership networks and project structures — alongside public parliamentary pages.

For the official Guurti website, the hierarchy should instead be:
`Parliamentary authority → parliamentary information → public participation → institutional communications → heritage/archive → international engagement → institutional development.`
The donor/intelligence environment should be a separate authenticated administrative platform.

## 3. Legislative information is the largest missing institutional layer
The codebase has bill-detail, voting, legislative timeline and legislative-progress components, but the repository evidence does not establish that these are connected to an authoritative, maintained legislative database.
That distinction is fundamental.

**Required system:**
Build a genuine **Guurti Legislative Information System (GLIS)** with:
- Bills
- Draft laws
- Laws passed
- Amendments
- Constitutional matters
- Motions
- Questions
- Committee consideration
- Committee reports
- Plenary consideration
- Voting
- Presidential/executive transmission
- Publication status
- Dates
- Documents
- Related proceedings
- Related members
- Related committees
- Search
- Permanent URLs
- Version history

Every item should have an institutional identifier (e.g., `JSL-GG-BILL-2027-001`).

## 4. Hansard / proceedings is a critical gap
There is no demonstrated authoritative Hansard/proceedings architecture in the repository tree. This should be one of the highest priorities.

The future website should contain:
- Proceedings
- Today's sitting
- Previous sittings
- Full sitting archive
- Agenda
- Order paper
- Minutes
- Hansard
- Speaker/Chair interventions
- Member interventions
- Motions
- Votes
- Decisions
- Committee proceedings
- Audio
- Video
- downloadable PDF
- searchable transcript

## 5. Committee architecture needs to become authoritative
The official system should have:
- Committee profile (Official name, Mandate, Legal basis)
- Chair / Deputy chair / Secretary / Members
- Membership history
- Areas of responsibility
- Meeting calendar
- Current/Previous agendas
- Minutes / Reports / Hearings
- Stakeholder submissions / Evidence / Recommendations
- Government responses / Follow-up actions
- Publications / Media / Contact

**Committee lifecycle:**
Referral → Evidence → Hearing → Deliberation → Report → Plenary → Government response → Follow-up

## 6. Member profiles need institutional verification
Each member profile should contain only verified institutional information:
- Full official name / Photo / Position
- Constituency/region where legally applicable
- Membership status
- Date of appointment/election
- Committee membership
- Leadership positions
- Parliamentary biography
- Official speeches
- Questions
- Motions
- Committee work
- Voting record where legally/publicly applicable
- Publications
- Contact mechanism
And critically: **historical membership records**.

## 7. Digital archive is much more important than the current gallery
The future system needs a **Parliamentary Digital Archive**.
Metadata required for every archival object: Identifier, Title, Date, Creator, Description, Subject, Language, Document type, Geographic coverage, Rights, Source, Physical location, Digital file, OCR status, Preservation status.

The archive should not simply be `PDF → website`. It needs:
`Physical record → conservation → scanning → OCR → metadata → quality assurance → preservation master → access copy → catalogue → public discovery`

## 8. Multilingual architecture is currently insufficient
For Guurti, the minimum strategic model should be:
**Somali + English + Arabic**
with language metadata attached to the actual content records.
Not just translating the interface. Maintain three controlled representations of parliamentary information. Critical documents should preserve their authoritative original-language version.

## 9. Citizen engagement needs to become a real workflow
The missing institutional workflows are:
- **Public submissions:** Open consultation → submission → acknowledgement → screening → committee → evidence → report → response → publication
- **Petitions:** Petition → verification → referral → committee consideration → response → outcome
- **Public hearings:** Notice, Registration, Agenda, Evidence, Transcript, Report, Government response
- **Public questions:** A controlled mechanism for citizens to submit questions.

## 10. Search needs to become the central parliamentary discovery engine
One search box should discover:
People + Bills + Laws + Committees + Proceedings + Hansard + Questions + Motions + Reports + Documents + Events + Speeches + Archive

## 11. Open-data/API architecture is a major opportunity
An official parliamentary API should expose controlled parliamentary entities:
`/api/v1/members`, `/api/v1/committees`, `/api/v1/bills`, `/api/v1/laws`, `/api/v1/proceedings`, `/api/v1/hansard`, `/api/v1/questions`, `/api/v1/motions`, `/api/v1/reports`, `/api/v1/documents`, `/api/v1/events`, `/api/v1/speeches`, `/api/v1/votes`

## 12. Communications architecture needs to become institutional
A Parliamentary Communications Operating Model is needed, containing: Newsroom, Press releases, Chairman's statements, Committee statements, Media enquiries, Press accreditation, Media library, Official photographs, Video, Audio, Speeches, Publications, Parliamentary calendar, Social media, Newsletter, RSS, Media contacts.

## 13. Social media governance is missing
Required backend Social Media Governance Module:
`Content → approval → publication → monitoring → response → escalation → analytics → archive`

## 14. Accessibility should be treated as a service requirement
Test: keyboard navigation, screen readers, contrast, focus states, captions, transcripts, audio descriptions, document accessibility, Somali typography, Arabic RTL, responsive tables, low-bandwidth performance, older devices.
The toolbar should be the last layer, not the accessibility strategy.

## 15. The website needs a low-bandwidth Somaliland mode
A Guurti website must assume: mobile-first usage, variable network quality, expensive data, older Android devices, users outside Hargeisa, intermittent connectivity.
Therefore: Lite mode, minimal JavaScript, compressed images, HTML-first pages, downloadable documents, low-resolution media option, transcript-first video, progressive loading, offline-friendly document access, aggressive caching.

## 16. Content governance is currently a critical institutional gap
Editorial roles required:
`Author → Editor → Legal/Institutional review → Approver → Publisher → Archivist`

## 17. Data provenance needs to be built into every page
Every major parliamentary record should answer: "Where did this information come from?"

## 18. The current technology stack is unnecessarily broad
For a production parliamentary system, simplify the architecture around:
Public web + CMS + parliamentary database + document repository + search + API + analytics + identity/access management.

## 19. WordPress theme should not become the authoritative data layer
Recommended Architecture:
- WordPress = editorial CMS
- Parliamentary data platform = authoritative structured database
- Next.js = public presentation layer
- Archive/DMS = authoritative document preservation layer

## 20. Cybersecurity is a major missing workstream
Add: role-based access control, MFA, privileged-user management, audit logs, secure document permissions, backup strategy, disaster recovery, vulnerability management, dependency monitoring, WAF/CDN, DDoS protection, secrets management, security logging, incident-response plan, business-continuity plan, recovery testing.

## 21. Institutional architecture I recommend
```text
            GOLAHA GUURTIDA
                   │
    ┌──────────────┴──────────────┐
    │                             │
PUBLIC PARLIAMENT         INTERNAL PARLIAMENT
Website / Portal              Staff Portal
    │                             │
 ┌──────┼─────────┐            ┌─────┼─────┐
 │      │         │            │     │     │
Laws  People Committees       CMS   DMS  Workflow
                  │
             ├── Hearings
             ├── Reports
             └── Oversight
                  ├── Hansard
                  ├── Votes
                  ├── Questions
                  ├── Motions
                  ├── Documents
                  └── Archive
                  │
                  ▼
      PARLIAMENTARY DATA PLATFORM
                  │
       ┌──────┼─────────┬─────────┐
       │      │         │         │
      API   Search  Analytics  Archive
                  │
                  ▼
       Open Parliamentary Data
```

## 23. Priority ranking
**P0 — Must fix before official launch**
Authoritative parliamentary data model, Verified member database, Verified committee database, Legislative information system, Hansard/proceedings, Document repository, Official archive, Content approval/version control, Data provenance, Security/access-control architecture

**P1 — Institutional-grade functionality**
Advanced parliamentary search, Committee workflow, Public consultations, Petitions, Public hearings, Live proceedings, Video/audio archive, Open-data/API layer, Multilingual content architecture, Low-bandwidth mode

**P2 — Strategic leadership**
Parliamentary research portal, International parliamentary diplomacy portal, Parliamentary Academy, Heritage Centre, Institutional statistics, Development/partnership portal, Parliamentary knowledge graph, SDG/NDP alignment, Parliamentary performance dashboard, Digital parliamentary museum

## 24. Most important conclusion
The next phase should be a “Prototype → Institutional Parliamentary Platform” transformation.
From pages that describe Parliament → a verified digital representation of Parliament itself.
Every record authoritative, traceable, searchable, accessible and preservable.
