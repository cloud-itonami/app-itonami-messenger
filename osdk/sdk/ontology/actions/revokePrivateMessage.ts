import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokePrivateMessage {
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
    hostId: {
      displayName: 'HostId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isRevoked: {
      displayName: 'IsRevoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    messageId: {
      displayName: 'MessageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    payloadSizeBytes: {
      displayName: 'PayloadSizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    recipientId: {
      displayName: 'RecipientId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    senderId: {
      displayName: 'SenderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sentAt: {
      displayName: 'SentAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotHostId: {
      displayName: 'SnapshotHostId';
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
  };

  /**
   * Marks a private message as revoked, triggering snapshot-based revocation propagation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hostId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isRevoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly messageId: ActionParam.PrimitiveType<'string'>;

    readonly payloadSizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly recipientId: ActionParam.PrimitiveType<'string'>;

    readonly senderId: ActionParam.PrimitiveType<'string'>;

    readonly sentAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly snapshotHostId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a private message as revoked, triggering snapshot-based revocation propagation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokePrivateMessage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokePrivateMessage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a private message as revoked, triggering snapshot-based revocation propagation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [hostId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isRevoked]
 * @param {ActionParam.PrimitiveType<"string">} messageId
 * @param {ActionParam.PrimitiveType<"integer">} [payloadSizeBytes]
 * @param {ActionParam.PrimitiveType<"string">} recipientId
 * @param {ActionParam.PrimitiveType<"string">} senderId
 * @param {ActionParam.PrimitiveType<"timestamp">} [sentAt]
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"string">} [snapshotHostId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokePrivateMessage extends ActionDefinition<revokePrivateMessage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokePrivateMessage';
    description: 'Marks a private message as revoked, triggering snapshot-based revocation propagation.';
    displayName: 'Revoke Private Message';
    modifiedEntities: {
      PrivateMessage: {
        created: true;
        modified: false;
      };
    };
    parameters: revokePrivateMessage.ParamsDefinition;
    rid: 'ri.action.revoke-private-message';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-private-message';

    signatures: revokePrivateMessage.Signatures;
  };
  apiName: 'revokePrivateMessage';
  type: 'action';
  unsanitizedApiName: 'revoke-private-message';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokePrivateMessage: revokePrivateMessage = {
  apiName: 'revokePrivateMessage',
  type: 'action',
  unsanitizedApiName: 'revoke-private-message',
  osdkMetadata: $osdkMetadata,
};
