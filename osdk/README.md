<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kaname — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kaname-v1`
- **Display Name**: Kaname Leverage-Point Synthesis
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kanameLeverageSynthesisToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kanameLeverageSynthesisToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ObservatoryDomain` (PK: `entityId`) — A per-domain observatory (tsumugi, keizu, kabuto, chie, shiori, abaki, shionome, busshi, hokorobi, kosatsu, inochi) that monitors a specific domain and emits datoms into the multil
- `DatomRecord` (PK: `entityId`) — A single datom (e + a + v + tx) emitted by an observatory into the multilayer graph, representing an atomic assertion about a domain state.
- `LeveragePoint` (PK: `entityId`) — A computed structural position in the multilayer graph whose release most improves resilience across the maximum number of domains, scored by L_i = C_i · (V_i / D) · (1 + B_i) · (1
- `OsekaiProposal` (PK: `entityId`) — A proposed opening intervention derived from the top-ranked leverage point, specifying the action to release the bottleneck and expected cross-domain impact.
- `CoverageReport` (PK: `entityId`) — A report measuring the completeness and freshness of observatory coverage across all domains in the multilayer graph.
- `GraphNode` (PK: `entityId`) — A node in the multilayer graph representing an entity or concept within a domain, connected by edges to other nodes across domains.
