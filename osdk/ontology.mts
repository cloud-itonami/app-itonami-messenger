import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-messenger under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMessengerSession = defineObject({
  apiName: "MessengerSession",
  displayName: "Messenger Session",
  pluralDisplayName: "Messenger Sessions",
  description: "A persistent session representing an authenticated messaging context between participants.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    participantAid: str(),
    participantBid: str(),
    isActive: bool(),
    messageCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrivateMessage = defineObject({
  apiName: "PrivateMessage",
  displayName: "Private Message",
  pluralDisplayName: "Private Messages",
  description: "An encrypted message unit exchanged within a messenger session, sealed via passkey or browser delivery.",
  primaryKeyPropertyApiName: "messageId",
  titlePropertyApiName: "messageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    messageId: str(),
    sessionId: str(),
    senderId: str(),
    recipientId: str(),
    sentAt: ts(),
    isRevoked: bool(),
    payloadSizeBytes: int(),
    hostId: str(),
    snapshotHostId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrowserDeliveryHost = defineObject({
  apiName: "BrowserDeliveryHost",
  displayName: "Browser Delivery Host",
  pluralDisplayName: "Browser Delivery Hosts",
  description: "A host entity responsible for routing and delivering messages to browser-based recipients.",
  primaryKeyPropertyApiName: "hostId",
  titlePropertyApiName: "hostId",
  implementsInterfaces: interfaceMapping,
  properties: {
    hostId: str(),
    browserEndpoint: str(),
    lastHeartbeat: ts(),
    isOnline: bool(),
    deliveryLatencyMs: dbl(),
    otehonHostId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPasskeySeal = defineObject({
  apiName: "PasskeySeal",
  displayName: "Passkey Seal",
  pluralDisplayName: "Passkey Seals",
  description: "A cryptographic seal applied to a message using a passkey for authentication and integrity.",
  primaryKeyPropertyApiName: "sealId",
  titlePropertyApiName: "sealId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sealId: str(),
    messageId: str(),
    sealAlgorithm: str(),
    sealedAt: ts(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSnapshotHost = defineObject({
  apiName: "SnapshotHost",
  displayName: "Snapshot Host",
  pluralDisplayName: "Snapshot Hosts",
  description: "An entity that maintains point-in-time snapshots of message state for revocation and audit purposes.",
  primaryKeyPropertyApiName: "snapshotHostId",
  titlePropertyApiName: "snapshotHostId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotHostId: str(),
    snapshotVersion: int(),
    lastSnapshotAt: ts(),
    storageUsedBytes: int(),
    isArchiving: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOtehonDeliveryHost = defineObject({
  apiName: "OtehonDeliveryHost",
  displayName: "Otehon Delivery Host",
  pluralDisplayName: "Otehon Delivery Hosts",
  description: "A delivery host implementing the Otehon protocol for local and remote message routing.",
  primaryKeyPropertyApiName: "otehonHostId",
  titlePropertyApiName: "otehonHostId",
  implementsInterfaces: interfaceMapping,
  properties: {
    otehonHostId: str(),
    protocolVersion: str(),
    routingMode: str(),
    messagesRouted: int(),
    lastActiveAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionMessages = defineLink({
  apiName: "sessionMessages",
  one: {
    object: objMessengerSession,
    metadata: {
      apiName: "messages",
      displayName: "messages",
      pluralDisplayName: "messages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrivateMessage,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkMessagePasskeySeal = defineLink({
  apiName: "messagePasskeySeal",
  one: {
    object: objPrivateMessage,
    metadata: {
      apiName: "seals",
      displayName: "seals",
      pluralDisplayName: "seals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPasskeySeal,
    metadata: {
      apiName: "message",
      displayName: "message",
      pluralDisplayName: "message",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "messageId",
});

export const linkHostDeliversMessage = defineLink({
  apiName: "hostDeliversMessage",
  one: {
    object: objBrowserDeliveryHost,
    metadata: {
      apiName: "deliveredMessages",
      displayName: "deliveredMessages",
      pluralDisplayName: "deliveredMessages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrivateMessage,
    metadata: {
      apiName: "deliveryHost",
      displayName: "deliveryHost",
      pluralDisplayName: "deliveryHost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "hostId",
});

export const linkSnapshotTracksMessage = defineLink({
  apiName: "snapshotTracksMessage",
  one: {
    object: objSnapshotHost,
    metadata: {
      apiName: "trackedMessages",
      displayName: "trackedMessages",
      pluralDisplayName: "trackedMessages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrivateMessage,
    metadata: {
      apiName: "snapshotHost",
      displayName: "snapshotHost",
      pluralDisplayName: "snapshotHost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "snapshotHostId",
});

export const linkOtehonRoutesViaHost = defineLink({
  apiName: "otehonRoutesViaHost",
  one: {
    object: objOtehonDeliveryHost,
    metadata: {
      apiName: "routedHosts",
      displayName: "routedHosts",
      pluralDisplayName: "routedHosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserDeliveryHost,
    metadata: {
      apiName: "routingHost",
      displayName: "routingHost",
      pluralDisplayName: "routingHost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "otehonHostId",
});

export const actionCreateMessengerSession = defineCreateObjectAction({
  objectType: objMessengerSession,
  apiName: "create-messenger-session",
  displayName: "Create Messenger Session",
  description: "Establishes a new encrypted messaging session between two participants.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    participantAid: reqStr(),
    participantBid: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokePrivateMessage = defineCreateObjectAction({
  objectType: objPrivateMessage,
  apiName: "revoke-private-message",
  displayName: "Revoke Private Message",
  description: "Marks a private message as revoked, triggering snapshot-based revocation propagation.",
  status: "active",
  parameterConfiguration: {
    messageId: reqStr(),
    sessionId: reqStr(),
    senderId: reqStr(),
    recipientId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyPasskeySeal = defineCreateObjectAction({
  objectType: objPasskeySeal,
  apiName: "apply-passkey-seal",
  displayName: "Apply Passkey Seal",
  description: "Applies a cryptographic passkey seal to a private message for authentication and integrity verification.",
  status: "active",
  parameterConfiguration: {
    sealId: reqStr(),
    messageId: reqStr(),
    sealAlgorithm: reqStr(),
    sealedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureSnapshot = defineCreateObjectAction({
  objectType: objSnapshotHost,
  apiName: "capture-snapshot",
  displayName: "Capture Snapshot",
  description: "Takes a point-in-time snapshot of message state for audit and revocation tracking.",
  status: "active",
  parameterConfiguration: {
    snapshotHostId: reqStr(),
    snapshotVersion: reqInt(),
    lastSnapshotAt: reqTs(),
    storageUsedBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterBrowserDeliveryHost = defineCreateObjectAction({
  objectType: objBrowserDeliveryHost,
  apiName: "register-browser-delivery-host",
  displayName: "Register Browser Delivery Host",
  description: "Registers a new browser-based delivery host endpoint for message routing.",
  status: "active",
  parameterConfiguration: {
    hostId: reqStr(),
    browserEndpoint: reqStr(),
    lastHeartbeat: reqTs(),
    isOnline: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
