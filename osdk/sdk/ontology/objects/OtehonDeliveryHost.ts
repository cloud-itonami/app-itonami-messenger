import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BrowserDeliveryHost } from './BrowserDeliveryHost.js';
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

export namespace OtehonDeliveryHost {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastActiveAt'
    | 'messagesRouted'
    | 'otehonHostId'
    | 'protocolVersion'
    | 'routingMode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly routedHosts: BrowserDeliveryHost.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'LastActiveAt'
     */
    readonly lastActiveAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MessagesRouted'
     */
    readonly messagesRouted: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OtehonHostId'
     */
    readonly otehonHostId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProtocolVersion'
     */
    readonly protocolVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoutingMode'
     */
    readonly routingMode: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<OtehonDeliveryHost, OtehonDeliveryHost.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OtehonDeliveryHost.Props = keyof OtehonDeliveryHost.Props,
  > = $Osdk.Instance<OtehonDeliveryHost, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OtehonDeliveryHost.Props = keyof OtehonDeliveryHost.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OtehonDeliveryHost extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OtehonDeliveryHost';
  primaryKeyApiName: 'otehonHostId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OtehonDeliveryHost.ObjectSet;
    props: OtehonDeliveryHost.Props;
    linksType: OtehonDeliveryHost.Links;
    strictProps: OtehonDeliveryHost.StrictProps;
    requiredProps: 'otehonHostId';
    apiName: 'OtehonDeliveryHost';
    description: 'A delivery host implementing the Otehon protocol for local and remote message routing.';
    displayName: 'Otehon Delivery Host';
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
      routedHosts: $ObjectMetadata.Link<BrowserDeliveryHost, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'otehonHostId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'LastActiveAt'
       */
      lastActiveAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MessagesRouted'
       */
      messagesRouted: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OtehonHostId'
       */
      otehonHostId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProtocolVersion'
       */
      protocolVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoutingMode'
       */
      routingMode: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.OtehonDeliveryHost';
    status: 'ACTIVE';
    titleProperty: 'otehonHostId';
    type: 'object';
    visibility: undefined;
  };
}

export const OtehonDeliveryHost = {
  type: 'object',
  apiName: 'OtehonDeliveryHost',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'otehonHostId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OtehonDeliveryHost',
  },
} satisfies OtehonDeliveryHost & { internalDoNotUseMetadata: { rid: string } } as OtehonDeliveryHost;
