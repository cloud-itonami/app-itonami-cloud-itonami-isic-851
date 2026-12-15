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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-851 under ADR-2608130100 and ADR-0093.",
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

export const objStudentRecord = defineObject({
  apiName: "StudentRecord",
  displayName: "Student Record",
  pluralDisplayName: "Student Records",
  description: "A registered and verified student enrolled in a pre-primary or primary school under ISIC 851. Must pass the Governor's student-verified check before any proposal can proceed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    givenNameRomaji: str(),
    familyNameRomaji: str(),
    enrollmentDate: ts(),
    isVerified: bool(),
    guardianCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSchoolProposal = defineObject({
  apiName: "SchoolProposal",
  displayName: "School Proposal",
  pluralDisplayName: "School Proposals",
  description: "A proposal artifact submitted by the coordination actor. All proposals must carry :effect :propose; any other effect value is rejected by the Governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalKind: str(),
    effectValue: str(),
    submittedAt: ts(),
    governorDecision: str(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorSession = defineObject({
  apiName: "GovernorSession",
  displayName: "Governor Session",
  pluralDisplayName: "Governor Sessions",
  description: "An instance of the schoolops-governor pipeline that evaluates a proposal through the propose → advise → govern → decide → commit|hold|escalate stages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    currentPhase: str(),
    trustScore: dbl(),
    hardCheckFailures: int(),
    sessionOpenedAt: ts(),
    isTerminal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRolloutPhase = defineObject({
  apiName: "RolloutPhase",
  displayName: "Rollout Phase",
  pluralDisplayName: "Rollout Phases",
  description: "A staged rollout phase (0–3) that gates which proposal kinds are permitted. Phase 0 is read-only; Phase 1 enables attendance-note logging only; Phase 2 adds meeting, supply, and st",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseNumber: int(),
    phaseLabel: str(),
    activatedAt: ts(),
    allowedProposalKinds: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGuardianContact = defineObject({
  apiName: "GuardianContact",
  displayName: "Guardian Contact",
  pluralDisplayName: "Guardian Contacts",
  description: "A registered guardian or parent contact associated with a student record. Used for scheduling parent-guardian meetings and family engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    guardianNameRomaji: str(),
    relationshipType: str(),
    contactChannel: str(),
    lastContactedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStaffShiftProposal = defineObject({
  apiName: "StaffShiftProposal",
  displayName: "Staff Shift Proposal",
  pluralDisplayName: "Staff Shift Proposals",
  description: "A proposal to coordinate a staff shift adjustment. Subject to Governor scope exclusion for any disciplinary or pedagogical implications.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    staffRole: str(),
    proposedStartDate: ts(),
    proposedEndDate: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStudentEnrollment = defineLink({
  apiName: "studentEnrollment",
  one: {
    object: objStudentRecord,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSchoolProposal,
    metadata: {
      apiName: "student",
      displayName: "student",
      pluralDisplayName: "student",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorEvaluatesProposal = defineLink({
  apiName: "governorEvaluatesProposal",
  one: {
    object: objGovernorSession,
    metadata: {
      apiName: "evaluatedProposals",
      displayName: "evaluatedProposals",
      pluralDisplayName: "evaluatedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSchoolProposal,
    metadata: {
      apiName: "governorSession",
      displayName: "governorSession",
      pluralDisplayName: "governorSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseGatesProposal = defineLink({
  apiName: "phaseGatesProposal",
  one: {
    object: objRolloutPhase,
    metadata: {
      apiName: "gatedProposals",
      displayName: "gatedProposals",
      pluralDisplayName: "gatedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSchoolProposal,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGuardianLinkedToStudent = defineLink({
  apiName: "guardianLinkedToStudent",
  one: {
    object: objGuardianContact,
    metadata: {
      apiName: "guardians",
      displayName: "guardians",
      pluralDisplayName: "guardians",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStudentRecord,
    metadata: {
      apiName: "student",
      displayName: "student",
      pluralDisplayName: "student",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftProposalUnderGovernor = defineLink({
  apiName: "shiftProposalUnderGovernor",
  one: {
    object: objStaffShiftProposal,
    metadata: {
      apiName: "governorSessions",
      displayName: "governorSessions",
      pluralDisplayName: "governorSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorSession,
    metadata: {
      apiName: "shiftProposal",
      displayName: "shiftProposal",
      pluralDisplayName: "shiftProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitCoordinationProposal = defineCreateObjectAction({
  objectType: objSchoolProposal,
  apiName: "submit-coordination-proposal",
  displayName: "Submit Coordination Proposal",
  description: "Creates a new SchoolProposal with effectValue set to 'propose' and validates that the proposalKind is within the closed allowlist.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalKind: reqStr(),
    effectValue: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunGovernorPipeline = defineCreateObjectAction({
  objectType: objGovernorSession,
  apiName: "run-governor-pipeline",
  displayName: "Run Governor Pipeline",
  description: "Initiates a GovernorSession and advances it through propose → advise → govern → decide stages, applying the three HARD checks (student verified, effect is propose, scope exclusion)",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    currentPhase: reqStr(),
    trustScore: reqDbl(),
    hardCheckFailures: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateRolloutPhase = defineCreateObjectAction({
  objectType: objRolloutPhase,
  apiName: "activate-rollout-phase",
  displayName: "Activate Rollout Phase",
  description: "Sets the isActive flag to true for the specified RolloutPhase and deactivates any previously active phase, enforcing the staged rollout sequence 0→3.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseNumber: reqInt(),
    phaseLabel: reqStr(),
    activatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterGuardianContact = defineCreateObjectAction({
  objectType: objGuardianContact,
  apiName: "register-guardian-contact",
  displayName: "Register Guardian Contact",
  description: "Creates a new GuardianContact record and links it to an existing StudentRecord, incrementing the student's guardianCount.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    guardianNameRomaji: reqStr(),
    relationshipType: reqStr(),
    contactChannel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveStaffShift = defineCreateObjectAction({
  objectType: objStaffShiftProposal,
  apiName: "approve-staff-shift",
  displayName: "Approve Staff Shift",
  description: "Marks a StaffShiftProposal as approved after Governor review, only if the proposal passed all hard checks and the current rollout phase permits staff-shift proposals.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    staffRole: reqStr(),
    proposedStartDate: reqTs(),
    proposedEndDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
