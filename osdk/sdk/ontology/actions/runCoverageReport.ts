import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runCoverageReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    connectivityIndex: {
      displayName: 'ConnectivityIndex';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gapsIdentified: {
      displayName: 'GapsIdentified';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalDomainsCovered: {
      displayName: 'TotalDomainsCovered';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalDomainsExpected: {
      displayName: 'TotalDomainsExpected';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Execute the coverage_report method to produce a domain coverage and connectivity summary.
   */
  export interface Params {
    readonly connectivityIndex: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gapsIdentified?: ActionParam.PrimitiveType<'integer'> | null;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly totalDomainsCovered: ActionParam.PrimitiveType<'integer'>;

    readonly totalDomainsExpected: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute the coverage_report method to produce a domain coverage and connectivity summary.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runCoverageReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runCoverageReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute the coverage_report method to produce a domain coverage and connectivity summary.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} connectivityIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [gapsIdentified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} totalDomainsCovered
 * @param {ActionParam.PrimitiveType<"integer">} totalDomainsExpected
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runCoverageReport extends ActionDefinition<runCoverageReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runCoverageReport';
    description: 'Execute the coverage_report method to produce a domain coverage and connectivity summary.';
    displayName: 'Run Coverage Report';
    modifiedEntities: {
      CoverageReport: {
        created: true;
        modified: false;
      };
    };
    parameters: runCoverageReport.ParamsDefinition;
    rid: 'ri.action.run-coverage-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-coverage-report';

    signatures: runCoverageReport.Signatures;
  };
  apiName: 'runCoverageReport';
  type: 'action';
  unsanitizedApiName: 'run-coverage-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const runCoverageReport: runCoverageReport = {
  apiName: 'runCoverageReport',
  type: 'action',
  unsanitizedApiName: 'run-coverage-report',
  osdkMetadata: $osdkMetadata,
};
