import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PrivateMessage } from './PrivateMessage.js';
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

export namespace SnapshotHost {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isArchiving'
    | 'lastSnapshotAt'
    | 'snapshotHostId'
    | 'snapshotVersion'
    | 'storageUsedBytes'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly trackedMessages: PrivateMessage.ObjectSet;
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
     *   display name: 'IsArchiving'
     */
    readonly isArchiving: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSnapshotAt'
     */
    readonly lastSnapshotAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotHostId'
     */
    readonly snapshotHostId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SnapshotVersion'
     */
    readonly snapshotVersion: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StorageUsedBytes'
     */
    readonly storageUsedBytes: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SnapshotHost, SnapshotHost.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SnapshotHost.Props = keyof SnapshotHost.Props,
  > = $Osdk.Instance<SnapshotHost, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SnapshotHost.Props = keyof SnapshotHost.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SnapshotHost extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SnapshotHost';
  primaryKeyApiName: 'snapshotHostId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SnapshotHost.ObjectSet;
    props: SnapshotHost.Props;
    linksType: SnapshotHost.Links;
    strictProps: SnapshotHost.StrictProps;
    requiredProps: 'snapshotHostId';
    apiName: 'SnapshotHost';
    description: 'An entity that maintains point-in-time snapshots of message state for revocation and audit purposes.';
    displayName: 'Snapshot Host';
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
      trackedMessages: $ObjectMetadata.Link<PrivateMessage, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'snapshotHostId';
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
       *   display name: 'IsArchiving'
       */
      isArchiving: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSnapshotAt'
       */
      lastSnapshotAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotHostId'
       */
      snapshotHostId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotVersion'
       */
      snapshotVersion: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StorageUsedBytes'
       */
      storageUsedBytes: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.SnapshotHost';
    status: 'ACTIVE';
    titleProperty: 'snapshotHostId';
    type: 'object';
    visibility: undefined;
  };
}

export const SnapshotHost = {
  type: 'object',
  apiName: 'SnapshotHost',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'snapshotHostId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SnapshotHost',
  },
} satisfies SnapshotHost & { internalDoNotUseMetadata: { rid: string } } as SnapshotHost;
