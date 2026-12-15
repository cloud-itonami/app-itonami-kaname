export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kaname" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kaname-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kanameleveragesynthesis" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKaname" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kaname Leverage-Point Ontology" as const;
export const ONTOLOGY_SUMMARY = "Cross-domain system-of-systems ontology modeling leverage-point synthesis, observatory graph joins, and intervention proposals across ten domains." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kaname-leverage-synthesis-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LeveragePoint": "entityId",
  "ObservatoryDomain": "entityId",
  "GraphNode": "entityId",
  "OsekaiProposal": "entityId",
  "DatomRecord": "entityId",
  "CoverageReport": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "compute-leverage-rank": {
    "objectType": "LeveragePoint",
    "primaryKey": "entityId"
  },
  "emit-datom": {
    "objectType": "DatomRecord",
    "primaryKey": "entityId"
  },
  "generate-osekai-proposal": {
    "objectType": "OsekaiProposal",
    "primaryKey": "entityId"
  },
  "run-coverage-report": {
    "objectType": "CoverageReport",
    "primaryKey": "entityId"
  },
  "sync-observatory-domain": {
    "objectType": "ObservatoryDomain",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
