# Phase 1: Foundation & Tooling - Context

**Gathered:** 2026-01-29
**Status:** Ready for planning

<domain>
## Phase Boundary

Validate tool stack (Markmap + VSCode + Mermaid) and establish project infrastructure before content creation. This phase proves the complete workflow works: edit markdown → see live preview → run build → get exportable output. No actual Nova architecture content is created here — that's Phase 2+.

</domain>

<decisions>
## Implementation Decisions

### Claude's Discretion

User deferred all infrastructure decisions to Claude. The following areas are open for Claude to determine during planning/implementation:

**Project Structure**
- Folder organization (source/, output/, scripts/)
- File naming conventions
- What goes in .gitignore

**Build Script Behavior**
- Script technology (bash, node, python)
- What the build produces
- Whether to validate content or just export
- Error handling approach

**Validation Approach**
- What test content proves the workflow works
- Definition of "validated" for each success criterion
- How to demonstrate live preview functionality

**Workflow Details**
- Live preview configuration
- Any automation beyond basic build script
- Documentation of the workflow for users

</decisions>

<specifics>
## Specific Ideas

No specific requirements — open to standard approaches.

User trusts Claude to make sensible infrastructure decisions that support the downstream phases (hierarchy, dependencies, revenue visualizations).

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 01-foundation-tooling*
*Context gathered: 2026-01-29*
