import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncObservatoryDomain {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    domainName: {
      displayName: 'DomainName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    edgeCount: {
      displayName: 'EdgeCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSyncAt: {
      displayName: 'LastSyncAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nodeCount: {
      displayName: 'NodeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    observatoryCode: {
      displayName: 'ObservatoryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Trigger data ingestion and synchronization for a specific observatory domain into the multilayer graph.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly domainName: ActionParam.PrimitiveType<'string'>;

    readonly edgeCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSyncAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nodeCount: ActionParam.PrimitiveType<'integer'>;

    readonly observatoryCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger data ingestion and synchronization for a specific observatory domain into the multilayer graph.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncObservatoryDomain.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncObservatoryDomain.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger data ingestion and synchronization for a specific observatory domain into the multilayer graph.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} domainName
 * @param {ActionParam.PrimitiveType<"integer">} [edgeCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncAt]
 * @param {ActionParam.PrimitiveType<"integer">} nodeCount
 * @param {ActionParam.PrimitiveType<"string">} observatoryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncObservatoryDomain extends ActionDefinition<syncObservatoryDomain.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncObservatoryDomain';
    description: 'Trigger data ingestion and synchronization for a specific observatory domain into the multilayer graph.';
    displayName: 'Sync Observatory Domain';
    modifiedEntities: {
      ObservatoryDomain: {
        created: true;
        modified: false;
      };
    };
    parameters: syncObservatoryDomain.ParamsDefinition;
    rid: 'ri.action.sync-observatory-domain';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-observatory-domain';

    signatures: syncObservatoryDomain.Signatures;
  };
  apiName: 'syncObservatoryDomain';
  type: 'action';
  unsanitizedApiName: 'sync-observatory-domain';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncObservatoryDomain: syncObservatoryDomain = {
  apiName: 'syncObservatoryDomain',
  type: 'action',
  unsanitizedApiName: 'sync-observatory-domain',
  osdkMetadata: $osdkMetadata,
};
