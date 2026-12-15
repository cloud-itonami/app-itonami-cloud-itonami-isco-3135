export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3135" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-313-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.metalproductionopscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3135" as const;
export const ONTOLOGY_DISPLAY_NAME = "Metal Production Process Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for back-office coordination of metal production plant operations, covering telemetry monitoring, maintenance scheduling, anomaly flagging, and governor-gated actor oversight under ISCO-08 31" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/metal-production-ops-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionShift": "shiftId",
  "TelemetryReading": "readingId",
  "MaintenanceOrder": "orderId",
  "AnomalyFlag": "flagId",
  "GovernorPolicy": "policyId",
  "OperatorIdentity": "identityId"
} as const;
export const ACTION_BINDINGS = {
  "flag-anomalous-reading": {
    "objectType": "AnomalyFlag",
    "primaryKey": "flagId"
  },
  "acknowledge-anomaly": {
    "objectType": "AnomalyFlag",
    "primaryKey": "flagId"
  },
  "schedule-maintenance": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "orderId"
  },
  "complete-maintenance": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "orderId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "policyId"
  },
  "verify-operator-identity": {
    "objectType": "OperatorIdentity",
    "primaryKey": "identityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
