import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kaname under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLeveragePoint = defineObject({
  apiName: "LeveragePoint",
  displayName: "要 (Kaname)",
  pluralDisplayName: "要 (Kaname)s",
  description: "A structural position in the multilayer graph whose release most improves resilience across the maximum number of domains.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concentrationScore: dbl(),
    versatilityWeight: dbl(),
    bridgeLoad: dbl(),
    opennessDiscount: dbl(),
    compositeLeverage: dbl(),
    domainsSpanned: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservatoryDomain = defineObject({
  apiName: "ObservatoryDomain",
  displayName: "観測所領域 (Observatory Domain)",
  pluralDisplayName: "観測所領域 (Observatory Domain)s",
  description: "A per-domain observatory (tsumugi, keizu, kabuto, chie, shiori, abaki, shionome, busshi, hokorobi, kosatsu, inochi) contributing nodes to the multilayer graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    domainName: str(),
    observatoryCode: str(),
    nodeCount: int(),
    edgeCount: int(),
    isActive: bool(),
    lastSyncAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraphNode = defineObject({
  apiName: "GraphNode",
  displayName: "グラフノード (Graph Node)",
  pluralDisplayName: "グラフノード (Graph Node)s",
  description: "A node in the multilayer graph produced by joining per-domain observatory outputs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeLabel: str(),
    centralityScore: dbl(),
    coverageRatio: dbl(),
    energyJoinScore: dbl(),
    sourceDomainId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOsekaiProposal = defineObject({
  apiName: "OsekaiProposal",
  displayName: "おせっかい提案 (Osekai Proposal)",
  pluralDisplayName: "おせっかい提案 (Osekai Proposal)s",
  description: "A proposed opening intervention derived from the top-ranked leverage point, designed to be constitutionally incapable of producing a kill-list.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalTitle: str(),
    targetLeveragePointId: str(),
    expectedResilienceGain: dbl(),
    safetyCharterCompliant: bool(),
    proposedAt: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomRecord = defineObject({
  apiName: "DatomRecord",
  displayName: "ダトム記録 (Datom Record)",
  pluralDisplayName: "ダトム記録 (Datom Record)s",
  description: "A datom emitted by the datom_emit method, representing a single fact in the Kotoba datom store.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datomAttribute: str(),
    datomValue: str(),
    sourceObservatoryId: str(),
    emittedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "カバレッジ報告 (Coverage Report)",
  pluralDisplayName: "カバレッジ報告 (Coverage Report)s",
  description: "A report summarizing domain coverage and graph connectivity produced by the coverage_report method.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    totalDomainsCovered: int(),
    totalDomainsExpected: int(),
    connectivityIndex: dbl(),
    gapsIdentified: int(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDomainContributesNodes = defineLink({
  apiName: "domainContributesNodes",
  one: {
    object: objObservatoryDomain,
    metadata: {
      apiName: "contributedNodes",
      displayName: "contributedNodes",
      pluralDisplayName: "contributedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGraphNode,
    metadata: {
      apiName: "sourceDomain",
      displayName: "sourceDomain",
      pluralDisplayName: "sourceDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNodeRankedAsLeverage = defineLink({
  apiName: "nodeRankedAsLeverage",
  one: {
    object: objGraphNode,
    metadata: {
      apiName: "rankedLeveragePoints",
      displayName: "rankedLeveragePoints",
      pluralDisplayName: "rankedLeveragePoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLeveragePoint,
    metadata: {
      apiName: "sourceNode",
      displayName: "sourceNode",
      pluralDisplayName: "sourceNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLeveragePointDrivesProposal = defineLink({
  apiName: "leveragePointDrivesProposal",
  one: {
    object: objLeveragePoint,
    metadata: {
      apiName: "drivenProposals",
      displayName: "drivenProposals",
      pluralDisplayName: "drivenProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOsekaiProposal,
    metadata: {
      apiName: "targetLeveragePoint",
      displayName: "targetLeveragePoint",
      pluralDisplayName: "targetLeveragePoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDomainEmitsDatoms = defineLink({
  apiName: "domainEmitsDatoms",
  one: {
    object: objObservatoryDomain,
    metadata: {
      apiName: "emittedDatoms",
      displayName: "emittedDatoms",
      pluralDisplayName: "emittedDatoms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomRecord,
    metadata: {
      apiName: "sourceDomain",
      displayName: "sourceDomain",
      pluralDisplayName: "sourceDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDomainCoveredByReport = defineLink({
  apiName: "domainCoveredByReport",
  one: {
    object: objObservatoryDomain,
    metadata: {
      apiName: "coveredByReports",
      displayName: "coveredByReports",
      pluralDisplayName: "coveredByReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageReport,
    metadata: {
      apiName: "sourceDomain",
      displayName: "sourceDomain",
      pluralDisplayName: "sourceDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionComputeLeverageRank = defineCreateObjectAction({
  objectType: objLeveragePoint,
  apiName: "compute-leverage-rank",
  displayName: "Compute Leverage Rank",
  description: "Recompute L_i = C_i · (V_i / D) · (1 + B_i) · (1 − open_i) for all graph nodes and rank them to identify the top leverage point.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concentrationScore: reqDbl(),
    versatilityWeight: reqDbl(),
    bridgeLoad: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitDatom = defineCreateObjectAction({
  objectType: objDatomRecord,
  apiName: "emit-datom",
  displayName: "Emit Datom",
  description: "Emit a new datom record from the ingested observatory data into the Kotoba datom store.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datomAttribute: reqStr(),
    datomValue: reqStr(),
    sourceObservatoryId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateOsekaiProposal = defineCreateObjectAction({
  objectType: objOsekaiProposal,
  apiName: "generate-osekai-proposal",
  displayName: "Generate Osekai Proposal",
  description: "Generate an intervention proposal targeting the highest-ranked leverage point, validated against the safety charter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalTitle: reqStr(),
    targetLeveragePointId: reqStr(),
    expectedResilienceGain: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunCoverageReport = defineCreateObjectAction({
  objectType: objCoverageReport,
  apiName: "run-coverage-report",
  displayName: "Run Coverage Report",
  description: "Execute the coverage_report method to produce a domain coverage and connectivity summary.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    totalDomainsCovered: reqInt(),
    totalDomainsExpected: reqInt(),
    connectivityIndex: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncObservatoryDomain = defineCreateObjectAction({
  objectType: objObservatoryDomain,
  apiName: "sync-observatory-domain",
  displayName: "Sync Observatory Domain",
  description: "Trigger data ingestion and synchronization for a specific observatory domain into the multilayer graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    domainName: reqStr(),
    observatoryCode: reqStr(),
    nodeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
