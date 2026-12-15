export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-0610-usa-api" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-06-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.apioilgasrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc0610UsaAp" as const;
export const ONTOLOGY_DISPLAY_NAME = "API Oil & Gas Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the American Petroleum Institute (ISIC 0610) industry rule and policy-statement catalog, governing compliance facts, association membership, and regulatory transparency across the crude-p" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/api-oil-gas-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRuleStatement": "entityId",
  "AssociationMember": "entityId",
  "ComplianceFact": "entityId",
  "RegulatoryTransparencyRecord": "entityId",
  "IsicClassification": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-rule-statement": {
    "objectType": "IndustryRuleStatement",
    "primaryKey": "entityId"
  },
  "register-association-member": {
    "objectType": "AssociationMember",
    "primaryKey": "entityId"
  },
  "verify-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "disclose-regulatory-record": {
    "objectType": "RegulatoryTransparencyRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
