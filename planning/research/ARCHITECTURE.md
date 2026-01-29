# Architecture Patterns: Visualization Documentation Projects

**Domain:** Architecture visualization with markdown-based tooling
**Researched:** 2026-01-29
**Overall Confidence:** HIGH (established patterns, verified with official docs)

## Recommended Architecture

```
NovaApp/Markmap/
|
+-- source/                     # SINGLE SOURCE OF TRUTH
|   +-- architecture.md         # Main markmap content (hierarchical)
|   +-- dependencies.md         # Mermaid flowchart definitions
|   +-- revenue-heatmap.excalidraw  # Visual diagram (JSON-based)
|   +-- timeline.md             # Mermaid gantt chart
|
+-- output/                     # GENERATED (gitignored or LFS)
|   +-- architecture.html       # Markmap interactive HTML
|   +-- dependencies.svg        # Exported diagram
|   +-- revenue-heatmap.png     # Exported with embedded scene
|   +-- timeline.svg            # Exported gantt
|
+-- scripts/                    # BUILD AUTOMATION
|   +-- build.sh                # Generate all outputs from sources
|   +-- watch.sh                # Development mode with auto-rebuild
|
+-- .vscode/
|   +-- settings.json           # Workspace-specific settings
|   +-- extensions.json         # Recommended extensions
|
+-- .gitignore                  # Ignore output/ (or use LFS)
+-- .gitattributes              # Handle binary files properly
+-- README.md                   # Usage instructions
```

### Component Boundaries

| Component | Responsibility | Format | Editable By |
|-----------|---------------|--------|-------------|
| `source/` | Single source of truth | Markdown, Excalidraw JSON | Human (text editor) |
| `output/` | Generated artifacts | HTML, PNG, SVG, PDF | Build script only |
| `scripts/` | Build automation | Shell/Node scripts | Developer |
| `.vscode/` | Editor configuration | JSON | Developer |

### Data Flow

```
                    EDIT                    BUILD                    VIEW/SHARE
                      |                       |                          |
                      v                       v                          v
+------------------+     +------------------+     +-------------------+
| source/*.md      | --> | markmap-cli      | --> | output/*.html     |
| (Markdown)       |     | mermaid-cli      |     | (Interactive)     |
|                  |     | excalidraw       |     |                   |
| source/*.excali- |     |                  |     | output/*.svg      |
| draw (JSON)      | --> | build.sh         | --> | output/*.png      |
+------------------+     +------------------+     +-------------------+
        |                                                 |
        |                                                 |
     VERSION                                           SHARE
    CONTROLLED                                      (presentations,
     (Git)                                           embeds, docs)
```

## Pattern: Single Source of Truth

**What:** All authoritative content lives in `source/` as editable text/JSON files. Generated outputs are derived, not hand-edited.

**Why this pattern:**
- **Version control friendly:** Markdown diffs are readable; PNG diffs are not
- **Easy updates:** Edit markdown, regenerate outputs
- **No drift:** Source and visualization always match
- **Collaboration:** Multiple people can edit source in parallel (merge conflicts are text-based)

**When:** Always. This is the foundational pattern for documentation-as-code.

**Example workflow:**
```bash
# Edit source
vim source/architecture.md

# Regenerate output
./scripts/build.sh

# Commit source only
git add source/
git commit -m "Update architecture: add Yield V2 details"

# Output regenerated on next build (CI or local)
```

## Pattern: Layered Visualization Files

**What:** Separate files for separate visualization concerns rather than one mega-file.

| File | Tool | Purpose | When to Use |
|------|------|---------|-------------|
| `architecture.md` | Markmap | Hierarchical overview | Structure, layers, components |
| `dependencies.md` | Mermaid flowchart | Relationships | DEPENDS ON, FEEDS INTO |
| `revenue-heatmap.excalidraw` | Excalidraw | Visual emphasis | Color coding, $ indicators |
| `timeline.md` | Mermaid gantt | Temporal view | Shipping order, blockers |

**Why this pattern:**
- Each tool excels at its specific visualization type
- Easier to update one aspect without touching others
- Smaller, focused files are easier to review

**When:** When you have multiple visualization types (structure AND flow AND timeline)

## Pattern: Build Script Automation

**What:** A single command regenerates all outputs from sources.

**scripts/build.sh example:**
```bash
#!/bin/bash
set -e

echo "Building visualizations..."

# Markmap: markdown -> HTML
npx markmap-cli source/architecture.md -o output/architecture.html --offline

# Mermaid: markdown -> SVG (requires mermaid-cli: npm install -g @mermaid-js/mermaid-cli)
npx mmdc -i source/dependencies.md -o output/dependencies.svg
npx mmdc -i source/timeline.md -o output/timeline.svg

# Excalidraw: Manual export (no CLI) or use excalidraw-export
# For now: Open in VSCode extension, export manually

echo "Build complete!"
```

**Why this pattern:**
- Reproducible builds
- CI/CD integration possible
- Single command to update everything
- New team members can build immediately

## Pattern: VSCode Workspace Configuration

**What:** Workspace-specific settings that make editing visualization files seamless.

**.vscode/settings.json:**
```json
{
  "files.associations": {
    "*.excalidraw": "json"
  },
  "markmap.autoFold": 2,
  "editor.wordWrap": "on",
  "[markdown]": {
    "editor.defaultFormatter": "yzhang.markdown-all-in-one"
  }
}
```

**.vscode/extensions.json:**
```json
{
  "recommendations": [
    "gera2ld.markmap-vscode",
    "bierner.markdown-mermaid",
    "pomdtr.excalidraw-editor"
  ]
}
```

**Why:** Ensures consistent editing experience across team members.

## Pattern: Version Control Strategy for Generated Files

**What:** Decide how to handle output files in Git.

### Option A: Gitignore Outputs (Recommended for this project)

**.gitignore:**
```
output/
```

**Pros:**
- Clean repository
- No merge conflicts on binaries
- Source is always authoritative

**Cons:**
- Must build locally or in CI to view
- Cannot link to outputs directly in GitHub

### Option B: Git LFS for Outputs

**.gitattributes:**
```
output/*.png filter=lfs diff=lfs merge=lfs -text
output/*.svg filter=lfs diff=lfs merge=lfs -text
```

**Pros:**
- Outputs viewable in GitHub
- History preserved without bloating repo

**Cons:**
- Requires LFS setup
- Storage limits on some platforms

### Option C: Commit Outputs Directly (Only for small projects)

Only viable if:
- Outputs change infrequently
- Files are small (SVG preferred over PNG)
- Repository will never grow large

**Recommendation for Nova Architecture Visualizer:** Use Option A (gitignore outputs) because:
- This is a living document with frequent updates
- Multiple output formats (HTML, PNG, SVG)
- Clean git history is more valuable than convenience

## Anti-Patterns to Avoid

### Anti-Pattern 1: Editing Generated Files Directly

**What:** Making changes in `output/*.svg` instead of `source/*.md`

**Why bad:**
- Changes lost on next build
- Source and output diverge
- Confuses other collaborators

**Detection:** Uncommitted changes in `output/` directory

**Instead:** Always edit source, then rebuild

### Anti-Pattern 2: Single Mega-File

**What:** Putting all diagrams (hierarchy + flow + timeline + heatmap) in one markdown file

**Why bad:**
- File becomes unwieldy
- Different tools need different input formats
- Can't update one view without touching others
- Merge conflicts more likely

**Instead:** Separate files per visualization type

### Anti-Pattern 3: No Build Automation

**What:** Manually opening each tool and exporting

**Why bad:**
- Inconsistent outputs (different export settings)
- Easy to forget a file
- Hard to hand off to others
- No CI/CD path

**Instead:** Script everything possible

### Anti-Pattern 4: Committing Excalidraw PNG Without Embedded Scene

**What:** Exporting PNG from Excalidraw without "Embed scene" option

**Why bad:**
- Cannot re-edit the diagram from the PNG
- Must keep separate .excalidraw file
- Doubles maintenance burden

**Instead:** Always export with "Embed scene" checked, OR keep .excalidraw file as source

## Suggested Build Order

Based on the data flow and dependencies, build the project in this order:

### Phase 1: Foundation

1. **Project structure** - Create directories, .gitignore, .gitattributes
2. **VSCode workspace** - settings.json, extensions.json
3. **Build script skeleton** - Empty build.sh that will grow

### Phase 2: Primary Visualization (Markmap)

4. **Source content** - Create source/architecture.md from nova-2.0-architecture.txt
5. **Markmap build** - Add markmap-cli to build.sh
6. **Test cycle** - Edit source, build, verify output

### Phase 3: Secondary Visualizations

7. **Dependencies diagram** - source/dependencies.md (Mermaid flowchart)
8. **Timeline** - source/timeline.md (Mermaid gantt)
9. **Add to build** - Extend build.sh for mermaid-cli

### Phase 4: Visual Diagrams

10. **Revenue heatmap** - source/revenue-heatmap.excalidraw
11. **Export workflow** - Document manual export process (no good CLI)

### Phase 5: Polish

12. **README** - Usage instructions for team
13. **CI/CD** - Optional automated builds on commit

## File Organization Decision Matrix

| Consideration | Single File | Multiple Files | Recommendation |
|---------------|-------------|----------------|----------------|
| Update frequency | Low | High | Multiple (frequent updates) |
| Number of views | 1-2 | 3+ | Multiple (5+ views planned) |
| Team size | Solo | Team | Multiple (team coordination) |
| Tool diversity | Same tool | Mixed tools | Multiple (Markmap + Mermaid + Excalidraw) |
| File size | Small (<100 lines) | Large (100+ lines) | Multiple (architecture.txt is 500+ lines) |

**Decision for Nova:** Multiple specialized files because:
- 5+ visualization types planned
- Mixed tooling (Markmap, Mermaid, Excalidraw)
- Source document is substantial
- Team will need to update independently

## Export Format Recommendations

| Format | Use Case | Tool Support | Recommendation |
|--------|----------|--------------|----------------|
| **HTML** | Interactive viewing | Markmap native | Primary for hierarchy |
| **SVG** | High-quality static, scalable | Mermaid, Excalidraw | Primary for diagrams |
| **PNG** | Presentations, embedding | All tools | Secondary (from SVG) |
| **PDF** | Print, formal documents | Convert from SVG | Tertiary |

**Export priority:** HTML (interactive) > SVG (quality) > PNG (compatibility) > PDF (formal)

## Sources

**Markmap:**
- [GitHub - markmap/markmap](https://github.com/markmap/markmap) - Project repository, monorepo structure
- [markmap-cli documentation](https://markmap.js.org/docs/packages--markmap-cli) - CLI options and usage
- [Markmap MCP Server](https://github.com/jinzcdev/markmap-mcp-server) - PNG/JPG/SVG export capabilities

**Mermaid:**
- [Mermaid Official Documentation](https://mermaid.js.org/) - Diagram syntax and configuration
- [GitHub - mermaid-js/mermaid](https://github.com/mermaid-js/mermaid) - Project repository
- [CS 346 Winter 2026 Reference](https://student.cs.uwaterloo.ca/~cs346/1261/reference/toolchain/documentation/) - Documentation best practices

**Excalidraw:**
- [GitHub - excalidraw/excalidraw](https://github.com/excalidraw/excalidraw) - Project repository
- [Embedded Scene Feature](https://kevinjalbert.com/using-excalidraws-embedded-scene-feature-for-collaborative-diagramming/) - Version control workflow

**Version Control:**
- [Handling Binary Files in Git](https://codiin.com/handling-binary-files-in-git-best-practices/) - Best practices
- [Git Attributes](https://git-scm.com/book/en/v2/Customizing-Git-Git-Attributes) - Official documentation

**VSCode Workspaces:**
- [Multi-root Workspaces](https://code.visualstudio.com/docs/editing/workspaces/multi-root-workspaces) - Official documentation
- [User and Workspace Settings](https://code.visualstudio.com/docs/getstarted/settings) - Settings hierarchy

**Documentation as Code:**
- [What is Docs as Code?](https://konghq.com/blog/learning-center/what-is-docs-as-code) - Patterns and practices
- [Documenting Software Architecture in Code Repository](https://medium.com/software-architecture-foundations/documenting-software-architecture-in-code-repository-74716412b0a2) - Architecture documentation

---

**Confidence levels:**
- File structure pattern: HIGH (established documentation-as-code practice)
- Data flow: HIGH (verified with tool documentation)
- Build automation: HIGH (CLI tools documented)
- Version control strategy: HIGH (well-established Git practices)
- Excalidraw export: MEDIUM (no CLI, manual process required)
