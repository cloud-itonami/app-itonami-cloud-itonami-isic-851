export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-851" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-851-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.primaryeducationcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic851" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pre-primary & Primary Education Coordination" as const;
export const ONTOLOGY_SUMMARY = "Governor-mediated coordination ontology for ISIC Rev.4 class 851 pre-primary and primary school back-office administration, enforcing proposal-only effects through a three-stage trust pipeline (propos" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/primary-education-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StudentRecord": "entityId",
  "SchoolProposal": "entityId",
  "GovernorSession": "entityId",
  "RolloutPhase": "entityId",
  "GuardianContact": "entityId",
  "StaffShiftProposal": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-coordination-proposal": {
    "objectType": "SchoolProposal",
    "primaryKey": "entityId"
  },
  "run-governor-pipeline": {
    "objectType": "GovernorSession",
    "primaryKey": "entityId"
  },
  "activate-rollout-phase": {
    "objectType": "RolloutPhase",
    "primaryKey": "entityId"
  },
  "register-guardian-contact": {
    "objectType": "GuardianContact",
    "primaryKey": "entityId"
  },
  "approve-staff-shift": {
    "objectType": "StaffShiftProposal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
