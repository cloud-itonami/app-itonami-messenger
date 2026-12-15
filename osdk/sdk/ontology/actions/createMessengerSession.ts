import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createMessengerSession {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    messageCount: {
      displayName: 'MessageCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    participantAid: {
      displayName: 'ParticipantAid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    participantBid: {
      displayName: 'ParticipantBid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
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
   * Establishes a new encrypted messaging session between two participants.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly messageCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly participantAid: ActionParam.PrimitiveType<'string'>;

    readonly participantBid: ActionParam.PrimitiveType<'string'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Establishes a new encrypted messaging session between two participants.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createMessengerSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createMessengerSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Establishes a new encrypted messaging session between two participants.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"integer">} [messageCount]
 * @param {ActionParam.PrimitiveType<"string">} participantAid
 * @param {ActionParam.PrimitiveType<"string">} participantBid
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createMessengerSession extends ActionDefinition<createMessengerSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createMessengerSession';
    description: 'Establishes a new encrypted messaging session between two participants.';
    displayName: 'Create Messenger Session';
    modifiedEntities: {
      MessengerSession: {
        created: true;
        modified: false;
      };
    };
    parameters: createMessengerSession.ParamsDefinition;
    rid: 'ri.action.create-messenger-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-messenger-session';

    signatures: createMessengerSession.Signatures;
  };
  apiName: 'createMessengerSession';
  type: 'action';
  unsanitizedApiName: 'create-messenger-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const createMessengerSession: createMessengerSession = {
  apiName: 'createMessengerSession',
  type: 'action',
  unsanitizedApiName: 'create-messenger-session',
  osdkMetadata: $osdkMetadata,
};
