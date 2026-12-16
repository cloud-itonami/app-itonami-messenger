<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-messenger — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-messenger-v1`
- **Display Name**: Itonami Messenger Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiMessengerToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiMessengerToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MessengerSession` (PK: `entityId`) — A governed session record that binds two participants for private message exchange.
- `PrivateMessage` (PK: `entityId`) — An encrypted message artifact exchanged within a messenger session.
- `BrowserDeliveryHost` (PK: `entityId`) — A browser-based delivery endpoint registered to receive and relay private messages.
- `OtehonDeliveryHost` (PK: `entityId`) — A server-side delivery host managed by the Otehon runtime for message relay.
- `PasskeySeal` (PK: `entityId`) — A cryptographic seal artifact that binds a passkey credential to a delivery host for authenticated message delivery.
- `SnapshotHost` (PK: `entityId`) — A host that captures and stores point-in-time snapshots of messenger session state for audit and recovery.
