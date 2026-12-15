export const REPO_FULL_NAME = "cloud-itonami/app-itonami-messenger" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-messenger-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamimessenger" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMessenger" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Messenger Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a Clojure-based end-to-end encrypted private messaging system with browser delivery, passkey sealing, and snapshot-based message revocation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-messenger-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MessengerSession": "sessionId",
  "PrivateMessage": "messageId",
  "BrowserDeliveryHost": "hostId",
  "PasskeySeal": "sealId",
  "SnapshotHost": "snapshotHostId",
  "OtehonDeliveryHost": "otehonHostId"
} as const;
export const ACTION_BINDINGS = {
  "create-messenger-session": {
    "objectType": "MessengerSession",
    "primaryKey": "sessionId"
  },
  "revoke-private-message": {
    "objectType": "PrivateMessage",
    "primaryKey": "messageId"
  },
  "apply-passkey-seal": {
    "objectType": "PasskeySeal",
    "primaryKey": "sealId"
  },
  "capture-snapshot": {
    "objectType": "SnapshotHost",
    "primaryKey": "snapshotHostId"
  },
  "register-browser-delivery-host": {
    "objectType": "BrowserDeliveryHost",
    "primaryKey": "hostId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
