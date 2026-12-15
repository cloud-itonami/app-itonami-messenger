import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerBrowserDeliveryHost {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    browserEndpoint: {
      displayName: 'BrowserEndpoint';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryLatencyMs: {
      displayName: 'DeliveryLatencyMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
      nullable: false;
      type: 'string';
    };
    isOnline: {
      displayName: 'IsOnline';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastHeartbeat: {
      displayName: 'LastHeartbeat';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    otehonHostId: {
      displayName: 'OtehonHostId';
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
   * Registers a new browser-based delivery host endpoint for message routing.
   */
  export interface Params {
    readonly browserEndpoint: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryLatencyMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hostId: ActionParam.PrimitiveType<'string'>;

    readonly isOnline: ActionParam.PrimitiveType<'boolean'>;

    readonly lastHeartbeat: ActionParam.PrimitiveType<'timestamp'>;

    readonly otehonHostId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new browser-based delivery host endpoint for message routing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerBrowserDeliveryHost.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerBrowserDeliveryHost.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new browser-based delivery host endpoint for message routing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} browserEndpoint
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [deliveryLatencyMs]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hostId
 * @param {ActionParam.PrimitiveType<"boolean">} isOnline
 * @param {ActionParam.PrimitiveType<"timestamp">} lastHeartbeat
 * @param {ActionParam.PrimitiveType<"string">} [otehonHostId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerBrowserDeliveryHost extends ActionDefinition<registerBrowserDeliveryHost.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerBrowserDeliveryHost';
    description: 'Registers a new browser-based delivery host endpoint for message routing.';
    displayName: 'Register Browser Delivery Host';
    modifiedEntities: {
      BrowserDeliveryHost: {
        created: true;
        modified: false;
      };
    };
    parameters: registerBrowserDeliveryHost.ParamsDefinition;
    rid: 'ri.action.register-browser-delivery-host';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-browser-delivery-host';

    signatures: registerBrowserDeliveryHost.Signatures;
  };
  apiName: 'registerBrowserDeliveryHost';
  type: 'action';
  unsanitizedApiName: 'register-browser-delivery-host';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerBrowserDeliveryHost: registerBrowserDeliveryHost = {
  apiName: 'registerBrowserDeliveryHost',
  type: 'action',
  unsanitizedApiName: 'register-browser-delivery-host',
  osdkMetadata: $osdkMetadata,
};
