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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-0610-usa-api under ADR-2608130100 and ADR-0093.",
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

export const objIndustryRuleStatement = defineObject({
  apiName: "IndustryRuleStatement",
  displayName: "Industry Rule Statement",
  pluralDisplayName: "Industry Rule Statements",
  description: "A single rule or policy statement published by the American Petroleum Institute, cataloged under ISIC 0610 (extraction of crude petroleum).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    title: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssociationMember = defineObject({
  apiName: "AssociationMember",
  displayName: "Association Member",
  pluralDisplayName: "Association Members",
  description: "An entity (company, trade body, or individual) that holds membership in the American Petroleum Institute.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberName: str(),
    membershipTier: str(),
    joinedDate: ts(),
    annualDuesUsd: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFact = defineObject({
  apiName: "ComplianceFact",
  displayName: "Compliance Fact",
  pluralDisplayName: "Compliance Facts",
  description: "An auditable fact record asserting that a member entity has satisfied a specific industry rule statement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verificationStatus: str(),
    evidenceHash: str(),
    verifiedAt: ts(),
    confidenceScore: dbl(),
    isAuditLedgerEntry: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryTransparencyRecord = defineObject({
  apiName: "RegulatoryTransparencyRecord",
  displayName: "Regulatory Transparency Record",
  pluralDisplayName: "Regulatory Transparency Records",
  description: "A published record documenting the transparency status of a rule or compliance action for public-sector oversight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationChannel: str(),
    disclosureLevel: str(),
    publishedAt: ts(),
    accessCount: int(),
    isRedacted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIsicClassification = defineObject({
  apiName: "IsicClassification",
  displayName: "ISIC Classification",
  pluralDisplayName: "ISIC Classifications",
  description: "An International Standard Industrial Classification entry used to categorize industry rules and association activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isicCode: str(),
    sectorName: str(),
    parentCode: str(),
    linkedRepoCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only entry in the compliance audit ledger tracking state transitions of rules, facts, and memberships.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    occurredAt: ts(),
    actorId: str(),
    checksum: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleStatementCoversIsic = defineLink({
  apiName: "ruleStatementCoversIsic",
  one: {
    object: objIndustryRuleStatement,
    metadata: {
      apiName: "coveredRules",
      displayName: "coveredRules",
      pluralDisplayName: "coveredRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIsicClassification,
    metadata: {
      apiName: "coveringRuleStatements",
      displayName: "coveringRuleStatements",
      pluralDisplayName: "coveringRuleStatements",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberSubjectToRule = defineLink({
  apiName: "memberSubjectToRule",
  one: {
    object: objAssociationMember,
    metadata: {
      apiName: "subjectRules",
      displayName: "subjectRules",
      pluralDisplayName: "subjectRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRuleStatement,
    metadata: {
      apiName: "subjectMembers",
      displayName: "subjectMembers",
      pluralDisplayName: "subjectMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceFactAssertsRule = defineLink({
  apiName: "complianceFactAssertsRule",
  one: {
    object: objComplianceFact,
    metadata: {
      apiName: "assertedRules",
      displayName: "assertedRules",
      pluralDisplayName: "assertedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRuleStatement,
    metadata: {
      apiName: "assertingFacts",
      displayName: "assertingFacts",
      pluralDisplayName: "assertingFacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceFactBelongsToMember = defineLink({
  apiName: "complianceFactBelongsToMember",
  one: {
    object: objComplianceFact,
    metadata: {
      apiName: "memberFacts",
      displayName: "memberFacts",
      pluralDisplayName: "memberFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssociationMember,
    metadata: {
      apiName: "factMember",
      displayName: "factMember",
      pluralDisplayName: "factMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryTracksCompliance = defineLink({
  apiName: "auditEntryTracksCompliance",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "trackedFacts",
      displayName: "trackedFacts",
      pluralDisplayName: "trackedFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFact,
    metadata: {
      apiName: "trackingEntry",
      displayName: "trackingEntry",
      pluralDisplayName: "trackingEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishRuleStatement = defineCreateObjectAction({
  objectType: objIndustryRuleStatement,
  apiName: "publish-rule-statement",
  displayName: "Publish Rule Statement",
  description: "Publishes a new industry rule statement into the API catalog under ISIC 0610, setting its effective date and mandatory flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    title: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterAssociationMember = defineCreateObjectAction({
  objectType: objAssociationMember,
  apiName: "register-association-member",
  displayName: "Register Association Member",
  description: "Registers a new member entity in the American Petroleum Institute with a specified membership tier and annual dues.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberName: reqStr(),
    membershipTier: reqStr(),
    joinedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyComplianceFact = defineCreateObjectAction({
  objectType: objComplianceFact,
  apiName: "verify-compliance-fact",
  displayName: "Verify Compliance Fact",
  description: "Verifies a compliance fact by validating its evidence hash and assigning a confidence score, transitioning status to verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verificationStatus: reqStr(),
    evidenceHash: reqStr(),
    verifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Seals an audit ledger entry as immutable, computing its checksum and preventing further modification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    occurredAt: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDiscloseRegulatoryRecord = defineCreateObjectAction({
  objectType: objRegulatoryTransparencyRecord,
  apiName: "disclose-regulatory-record",
  displayName: "Disclose Regulatory Record",
  description: "Publishes a regulatory transparency record to the designated channel at the specified disclosure level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationChannel: reqStr(),
    disclosureLevel: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
