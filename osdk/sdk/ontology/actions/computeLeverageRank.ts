import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeLeverageRank {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bridgeLoad: {
      displayName: 'BridgeLoad';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    compositeLeverage: {
      displayName: 'CompositeLeverage';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    concentrationScore: {
      displayName: 'ConcentrationScore';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRanked: {
      displayName: 'IsRanked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    opennessDiscount: {
      displayName: 'OpennessDiscount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
    versatilityScore: {
      displayName: 'VersatilityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Recomputes the composite leverage score L_i = C_i · (V_i / D) · (1 + B_i) · (1 − open_i) for all leverage points and marks the argmax as the 要.
   */
  export interface Params {
    readonly bridgeLoad: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly compositeLeverage?: ActionParam.PrimitiveType<'double'> | null;

    readonly concentrationScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRanked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly opennessDiscount?: ActionParam.PrimitiveType<'double'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly versatilityScore: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recomputes the composite leverage score L_i = C_i · (V_i / D) · (1 + B_i) · (1 − open_i) for all leverage points and marks the argmax as the 要.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeLeverageRank.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeLeverageRank.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recomputes the composite leverage score L_i = C_i · (V_i / D) · (1 + B_i) · (1 − open_i) for all leverage points and marks the argmax as the 要.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} bridgeLoad
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} [compositeLeverage]
 * @param {ActionParam.PrimitiveType<"double">} concentrationScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRanked]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} [opennessDiscount]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} versatilityScore
 */
export interface computeLeverageRank extends ActionDefinition<computeLeverageRank.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeLeverageRank';
    description: 'Recomputes the composite leverage score L_i = C_i · (V_i / D) · (1 + B_i) · (1 − open_i) for all leverage points and marks the argmax as the 要.';
    displayName: 'Compute Leverage Rank';
    modifiedEntities: {
      LeveragePoint: {
        created: true;
        modified: false;
      };
    };
    parameters: computeLeverageRank.ParamsDefinition;
    rid: 'ri.action.compute-leverage-rank';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-leverage-rank';

    signatures: computeLeverageRank.Signatures;
  };
  apiName: 'computeLeverageRank';
  type: 'action';
  unsanitizedApiName: 'compute-leverage-rank';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeLeverageRank: computeLeverageRank = {
  apiName: 'computeLeverageRank',
  type: 'action',
  unsanitizedApiName: 'compute-leverage-rank',
  osdkMetadata: $osdkMetadata,
};
