import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PrivateMessage } from './PrivateMessage.js';
import type { OtehonDeliveryHost } from './OtehonDeliveryHost.js';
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

export namespace BrowserDeliveryHost {
  export type PropertyKeys =
    | 'browserEndpoint'
    | 'createdAt'
    | 'deliveryLatencyMs'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hostId'
    | 'isOnline'
    | 'lastHeartbeat'
    | 'otehonHostId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly deliveredMessages: PrivateMessage.ObjectSet;
    readonly routingHost: $SingleLinkAccessor<OtehonDeliveryHost>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BrowserEndpoint'
     */
    readonly browserEndpoint: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveryLatencyMs'
     */
    readonly deliveryLatencyMs: $PropType['double'] | undefined;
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
     *   display name: 'HostId'
     */
    readonly hostId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsOnline'
     */
    readonly isOnline: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastHeartbeat'
     */
    readonly lastHeartbeat: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OtehonHostId'
     */
    readonly otehonHostId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BrowserDeliveryHost, BrowserDeliveryHost.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BrowserDeliveryHost.Props = keyof BrowserDeliveryHost.Props,
  > = $Osdk.Instance<BrowserDeliveryHost, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BrowserDeliveryHost.Props = keyof BrowserDeliveryHost.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BrowserDeliveryHost extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BrowserDeliveryHost';
  primaryKeyApiName: 'hostId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BrowserDeliveryHost.ObjectSet;
    props: BrowserDeliveryHost.Props;
    linksType: BrowserDeliveryHost.Links;
    strictProps: BrowserDeliveryHost.StrictProps;
    requiredProps: 'hostId';
    apiName: 'BrowserDeliveryHost';
    description: 'A host entity responsible for routing and delivering messages to browser-based recipients.';
    displayName: 'Browser Delivery Host';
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
      deliveredMessages: $ObjectMetadata.Link<PrivateMessage, true>;
      routingHost: $ObjectMetadata.Link<OtehonDeliveryHost, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'hostId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BrowserEndpoint'
       */
      browserEndpoint: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveryLatencyMs'
       */
      deliveryLatencyMs: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'HostId'
       */
      hostId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsOnline'
       */
      isOnline: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastHeartbeat'
       */
      lastHeartbeat: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OtehonHostId'
       */
      otehonHostId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.BrowserDeliveryHost';
    status: 'ACTIVE';
    titleProperty: 'hostId';
    type: 'object';
    visibility: undefined;
  };
}

export const BrowserDeliveryHost = {
  type: 'object',
  apiName: 'BrowserDeliveryHost',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'hostId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BrowserDeliveryHost',
  },
} satisfies BrowserDeliveryHost & { internalDoNotUseMetadata: { rid: string } } as BrowserDeliveryHost;
