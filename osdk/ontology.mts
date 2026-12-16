import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMessengerSession = defineObject({
  apiName: "MessengerSession",
  displayName: "Messenger Session",
  pluralDisplayName: "Messenger Sessions",
  description: "A governed session record that binds two participants for private message exchange.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionLabel: str(),
    isActive: bool(),
    participantCount: int(),
    sessionKeyDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrivateMessage = defineObject({
  apiName: "PrivateMessage",
  displayName: "Private Message",
  pluralDisplayName: "Private Messages",
  description: "An encrypted message artifact exchanged within a messenger session.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    messageDigest: str(),
    sentAt: ts(),
    isRevoked: bool(),
    payloadSizeBytes: int(),
    deliveryConfidence: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrowserDeliveryHost = defineObject({
  apiName: "BrowserDeliveryHost",
  displayName: "Browser Delivery Host",
  pluralDisplayName: "Browser Delivery Hosts",
  description: "A browser-based delivery endpoint registered to receive and relay private messages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hostLabel: str(),
    registeredAt: ts(),
    connectionLatencyMs: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOtehonDeliveryHost = defineObject({
  apiName: "OtehonDeliveryHost",
  displayName: "Otehon Delivery Host",
  pluralDisplayName: "Otehon Delivery Hosts",
  description: "A server-side delivery host managed by the Otehon runtime for message relay.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hostLabel: str(),
    registeredAt: ts(),
    isOperational: bool(),
    throughputCapacity: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPasskeySeal = defineObject({
  apiName: "PasskeySeal",
  displayName: "Passkey Seal",
  pluralDisplayName: "Passkey Seals",
  description: "A cryptographic seal artifact that binds a passkey credential to a delivery host for authenticated message delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sealDigest: str(),
    sealedAt: ts(),
    isValid: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSnapshotHost = defineObject({
  apiName: "SnapshotHost",
  displayName: "Snapshot Host",
  pluralDisplayName: "Snapshot Hosts",
  description: "A host that captures and stores point-in-time snapshots of messenger session state for audit and recovery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotLabel: str(),
    capturedAt: ts(),
    isImmutable: bool(),
    recordCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
  manyForeignKeyProperty: "entityId",
});

export const linkMessageDeliveryHosts = defineLink({
  apiName: "messageDeliveryHosts",
  one: {
    object: objPrivateMessage,
    metadata: {
      apiName: "browserHosts",
      displayName: "browserHosts",
      pluralDisplayName: "browserHosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserDeliveryHost,
    metadata: {
      apiName: "message",
      displayName: "message",
      pluralDisplayName: "message",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHostPasskeySeals = defineLink({
  apiName: "hostPasskeySeals",
  one: {
    object: objBrowserDeliveryHost,
    metadata: {
      apiName: "passkeySeals",
      displayName: "passkeySeals",
      pluralDisplayName: "passkeySeals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPasskeySeal,
    metadata: {
      apiName: "host",
      displayName: "host",
      pluralDisplayName: "host",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionSnapshotHosts = defineLink({
  apiName: "sessionSnapshotHosts",
  one: {
    object: objMessengerSession,
    metadata: {
      apiName: "snapshotHosts",
      displayName: "snapshotHosts",
      pluralDisplayName: "snapshotHosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSnapshotHost,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOtehonHostBrowserPeers = defineLink({
  apiName: "otehonHostBrowserPeers",
  one: {
    object: objOtehonDeliveryHost,
    metadata: {
      apiName: "browserPeers",
      displayName: "browserPeers",
      pluralDisplayName: "browserPeers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserDeliveryHost,
    metadata: {
      apiName: "otehonHost",
      displayName: "otehonHost",
      pluralDisplayName: "otehonHost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiMessengerToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiMessengerGovernedRecords",
      displayName: "itonamiMessengerGovernedRecords",
      pluralDisplayName: "itonamiMessengerGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMessengerSession,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiMessengerToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiMessengerDomainItems",
      displayName: "itonamiMessengerDomainItems",
      pluralDisplayName: "itonamiMessengerDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMessengerSession,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateMessengerSession = defineCreateObjectAction({
  objectType: objMessengerSession,
  apiName: "create-messenger-session",
  displayName: "Create Messenger Session",
  description: "Creates a new messenger session with initial participant enrollment and key material generation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionLabel: reqStr(),
    isActive: reqBool(),
    participantCount: reqInt(),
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
  description: "Marks a private message as revoked, preventing further delivery to registered hosts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    messageDigest: reqStr(),
    sentAt: reqTs(),
    isRevoked: reqBool(),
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
  description: "Registers a new browser-based delivery host endpoint for message relay.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hostLabel: reqStr(),
    registeredAt: reqTs(),
    connectionLatencyMs: reqInt(),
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
  description: "Applies a cryptographic passkey seal to bind a credential to a delivery host.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sealDigest: reqStr(),
    sealedAt: reqTs(),
    isValid: reqBool(),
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
  description: "Captures a point-in-time immutable snapshot of messenger session state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotLabel: reqStr(),
    capturedAt: reqTs(),
    isImmutable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
