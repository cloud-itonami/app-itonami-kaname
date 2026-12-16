import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objObservatoryDomain = defineObject({
  apiName: "ObservatoryDomain",
  displayName: "Observatory Domain",
  pluralDisplayName: "Observatory Domains",
  description: "A per-domain observatory (tsumugi, keizu, kabuto, chie, shiori, abaki, shionome, busshi, hokorobi, kosatsu, inochi) that monitors a specific domain and emits datoms into the multil",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    domainName: str(),
    domainCategory: str(),
    isActive: bool(),
    lastSyncedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomRecord = defineObject({
  apiName: "DatomRecord",
  displayName: "Datom Record",
  pluralDisplayName: "Datom Records",
  description: "A single datom (e + a + v + tx) emitted by an observatory into the multilayer graph, representing an atomic assertion about a domain state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subjectEntity: str(),
    attributeName: str(),
    valueString: str(),
    transactionId: int(),
    emittedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeveragePoint = defineObject({
  apiName: "LeveragePoint",
  displayName: "Leverage Point (律速)",
  pluralDisplayName: "Leverage Point (律速)s",
  description: "A computed structural position in the multilayer graph whose release most improves resilience across the maximum number of domains, scored by L_i = C_i · (V_i / D) · (1 + B_i) · (1",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concentrationScore: dbl(),
    versatilityScore: dbl(),
    bridgeLoad: dbl(),
    opennessDiscount: dbl(),
    compositeLeverage: dbl(),
    isRanked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOsekaiProposal = defineObject({
  apiName: "OsekaiProposal",
  displayName: "Osekai Proposal (おせっかい)",
  pluralDisplayName: "Osekai Proposal (おせっかい)s",
  description: "A proposed opening intervention derived from the top-ranked leverage point, specifying the action to release the bottleneck and expected cross-domain impact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalTitle: str(),
    interventionDescription: str(),
    targetDomainsAffected: int(),
    proposedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "A report measuring the completeness and freshness of observatory coverage across all domains in the multilayer graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    totalDomainsCovered: int(),
    totalDomainsExpected: int(),
    coverageRatio: dbl(),
    stalenessThreshold: dbl(),
    generatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraphNode = defineObject({
  apiName: "GraphNode",
  displayName: "Graph Node",
  pluralDisplayName: "Graph Nodes",
  description: "A node in the multilayer graph representing an entity or concept within a domain, connected by edges to other nodes across domains.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeLabel: str(),
    centralityScore: dbl(),
    domainOrigin: str(),
    crossDomainEdges: int(),
    lastUpdatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDomainEmitsDatom = defineLink({
  apiName: "domainEmitsDatom",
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

export const linkDomainContainsGraphNode = defineLink({
  apiName: "domainContainsGraphNode",
  one: {
    object: objObservatoryDomain,
    metadata: {
      apiName: "graphNodes",
      displayName: "graphNodes",
      pluralDisplayName: "graphNodes",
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

export const linkGraphNodeYieldsLeveragePoint = defineLink({
  apiName: "graphNodeYieldsLeveragePoint",
  one: {
    object: objGraphNode,
    metadata: {
      apiName: "derivedLeveragePoints",
      displayName: "derivedLeveragePoints",
      pluralDisplayName: "derivedLeveragePoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLeveragePoint,
    metadata: {
      apiName: "sourceGraphNode",
      displayName: "sourceGraphNode",
      pluralDisplayName: "sourceGraphNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLeveragePointDrivesOsekai = defineLink({
  apiName: "leveragePointDrivesOsekai",
  one: {
    object: objLeveragePoint,
    metadata: {
      apiName: "proposedInterventions",
      displayName: "proposedInterventions",
      pluralDisplayName: "proposedInterventions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOsekaiProposal,
    metadata: {
      apiName: "sourceLeveragePoint",
      displayName: "sourceLeveragePoint",
      pluralDisplayName: "sourceLeveragePoint",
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
      apiName: "coverageReports",
      displayName: "coverageReports",
      pluralDisplayName: "coverageReports",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "kanameLeverageSynthesisToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kanameLeverageSynthesisGovernedRecords",
      displayName: "kanameLeverageSynthesisGovernedRecords",
      pluralDisplayName: "kanameLeverageSynthesisGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservatoryDomain,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kanameLeverageSynthesisToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kanameLeverageSynthesisDomainItems",
      displayName: "kanameLeverageSynthesisDomainItems",
      pluralDisplayName: "kanameLeverageSynthesisDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservatoryDomain,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionComputeLeverageRank = defineCreateObjectAction({
  objectType: objLeveragePoint,
  apiName: "compute-leverage-rank",
  displayName: "Compute Leverage Rank",
  description: "Recomputes the composite leverage score L_i = C_i · (V_i / D) · (1 + B_i) · (1 − open_i) for all leverage points and marks the argmax as the 要.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concentrationScore: reqDbl(),
    versatilityScore: reqDbl(),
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
  description: "Emits a new datom (e + a + v + tx) from an observatory domain into the multilayer graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subjectEntity: reqStr(),
    attributeName: reqStr(),
    valueString: reqStr(),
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
  description: "Generates an osekai proposal from the top-ranked leverage point, specifying the opening intervention and expected cross-domain impact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalTitle: reqStr(),
    interventionDescription: reqStr(),
    targetDomainsAffected: reqInt(),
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
  description: "Executes a coverage analysis across all observatory domains and produces a freshness and completeness report.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    totalDomainsCovered: reqInt(),
    totalDomainsExpected: reqInt(),
    coverageRatio: reqDbl(),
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
  description: "Synchronizes an observatory domain with the multilayer graph, updating its lastSyncedAt timestamp and refreshing emitted datoms.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    domainName: reqStr(),
    domainCategory: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
