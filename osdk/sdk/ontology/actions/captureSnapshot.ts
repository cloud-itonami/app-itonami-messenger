import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isArchiving: {
      displayName: 'IsArchiving';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSnapshotAt: {
      displayName: 'LastSnapshotAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    snapshotHostId: {
      displayName: 'SnapshotHostId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotVersion: {
      displayName: 'SnapshotVersion';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    storageUsedBytes: {
      displayName: 'StorageUsedBytes';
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
   * Takes a point-in-time snapshot of message state for audit and revocation tracking.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isArchiving?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSnapshotAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly snapshotHostId: ActionParam.PrimitiveType<'string'>;

    readonly snapshotVersion: ActionParam.PrimitiveType<'integer'>;

    readonly storageUsedBytes: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Takes a point-in-time snapshot of message state for audit and revocation tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Takes a point-in-time snapshot of message state for audit and revocation tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isArchiving]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastSnapshotAt
 * @param {ActionParam.PrimitiveType<"string">} snapshotHostId
 * @param {ActionParam.PrimitiveType<"integer">} snapshotVersion
 * @param {ActionParam.PrimitiveType<"integer">} storageUsedBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureSnapshot extends ActionDefinition<captureSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureSnapshot';
    description: 'Takes a point-in-time snapshot of message state for audit and revocation tracking.';
    displayName: 'Capture Snapshot';
    modifiedEntities: {
      SnapshotHost: {
        created: true;
        modified: false;
      };
    };
    parameters: captureSnapshot.ParamsDefinition;
    rid: 'ri.action.capture-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-snapshot';

    signatures: captureSnapshot.Signatures;
  };
  apiName: 'captureSnapshot';
  type: 'action';
  unsanitizedApiName: 'capture-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureSnapshot: captureSnapshot = {
  apiName: 'captureSnapshot',
  type: 'action',
  unsanitizedApiName: 'capture-snapshot',
  osdkMetadata: $osdkMetadata,
};
