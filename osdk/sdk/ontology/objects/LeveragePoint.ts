import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GraphNode } from './GraphNode.js';
import type { OsekaiProposal } from './OsekaiProposal.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace LeveragePoint {
  export type PropertyKeys =
    | 'bridgeLoad'
    | 'compositeLeverage'
    | 'concentrationScore'
    | 'createdAt'
    | 'domainsSpanned'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'opennessDiscount'
    | 'updatedAt'
    | 'validationDigest'
    | 'versatilityWeight';

  export interface Links {
    readonly drivenProposals: OsekaiProposal.ObjectSet;
    readonly sourceNode: $SingleLinkAccessor<GraphNode>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BridgeLoad'
     */
    readonly bridgeLoad: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompositeLeverage'
     */
    readonly compositeLeverage: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConcentrationScore'
     */
    readonly concentrationScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DomainsSpanned'
     */
    readonly domainsSpanned: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OpennessDiscount'
     */
    readonly opennessDiscount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VersatilityWeight'
     */
    readonly versatilityWeight: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LeveragePoint, LeveragePoint.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LeveragePoint.Props = keyof LeveragePoint.Props,
  > = $Osdk.Instance<LeveragePoint, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LeveragePoint.Props = keyof LeveragePoint.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LeveragePoint extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LeveragePoint';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LeveragePoint.ObjectSet;
    props: LeveragePoint.Props;
    linksType: LeveragePoint.Links;
    strictProps: LeveragePoint.StrictProps;
    requiredProps: 'entityId';
    apiName: 'LeveragePoint';
    description: 'A structural position in the multilayer graph whose release most improves resilience across the maximum number of domains.';
    displayName: '要 (Kaname)';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      drivenProposals: $ObjectMetadata.Link<OsekaiProposal, true>;
      sourceNode: $ObjectMetadata.Link<GraphNode, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BridgeLoad'
       */
      bridgeLoad: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompositeLeverage'
       */
      compositeLeverage: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConcentrationScore'
       */
      concentrationScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DomainsSpanned'
       */
      domainsSpanned: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OpennessDiscount'
       */
      opennessDiscount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VersatilityWeight'
       */
      versatilityWeight: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.LeveragePoint';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const LeveragePoint = {
  type: 'object',
  apiName: 'LeveragePoint',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LeveragePoint',
  },
} satisfies LeveragePoint & { internalDoNotUseMetadata: { rid: string } } as LeveragePoint;
