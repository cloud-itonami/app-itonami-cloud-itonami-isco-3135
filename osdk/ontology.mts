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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3135 under ADR-2608130100 and ADR-0093.",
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

export const objProductionShift = defineObject({
  apiName: "ProductionShift",
  displayName: "Production Shift",
  pluralDisplayName: "Production Shifts",
  description: "A scheduled shift window during which a metal production plant operates under a designated operator.",
  primaryKeyPropertyApiName: "shiftId",
  titlePropertyApiName: "shiftId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shiftId: str(),
    shiftDate: ts(),
    startHour: int(),
    endHour: int(),
    operatorId: str(),
    isNightShift: bool(),
    identityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTelemetryReading = defineObject({
  apiName: "TelemetryReading",
  displayName: "Telemetry Reading",
  pluralDisplayName: "Telemetry Readings",
  description: "A single sensor measurement captured from the metal production plant during operations.",
  primaryKeyPropertyApiName: "readingId",
  titlePropertyApiName: "readingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    readingId: str(),
    sensorCode: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    capturedAt: ts(),
    isAnomalous: bool(),
    shiftId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceOrder = defineObject({
  apiName: "MaintenanceOrder",
  displayName: "Maintenance Order",
  pluralDisplayName: "Maintenance Orders",
  description: "A work order for scheduled or corrective maintenance on plant equipment.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    equipmentId: str(),
    scheduledDate: ts(),
    priorityLevel: int(),
    isCompleted: bool(),
    estimatedDurationMinutes: int(),
    shiftId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnomalyFlag = defineObject({
  apiName: "AnomalyFlag",
  displayName: "Anomaly Flag",
  pluralDisplayName: "Anomaly Flags",
  description: "A flag raised by the governor-gated actor when telemetry deviates from expected operating parameters.",
  primaryKeyPropertyApiName: "flagId",
  titlePropertyApiName: "flagId",
  implementsInterfaces: interfaceMapping,
  properties: {
    flagId: str(),
    severity: str(),
    description: str(),
    raisedAt: ts(),
    isAcknowledged: bool(),
    relatedReadingId: str(),
    readingId: str(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governance rule that constrains the autonomous actions of the coordination actor.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    constraintType: str(),
    isActive: bool(),
    effectiveFrom: ts(),
    reviewIntervalDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorIdentity = defineObject({
  apiName: "OperatorIdentity",
  displayName: "Operator Identity",
  pluralDisplayName: "Operator Identitys",
  description: "A verified identity record for a plant operator authorized to interact with the coordination system.",
  primaryKeyPropertyApiName: "identityId",
  titlePropertyApiName: "identityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    identityId: str(),
    displayName: str(),
    roleCode: str(),
    certificationLevel: int(),
    lastVerifiedAt: ts(),
    isRevoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkShiftProducedReadings = defineLink({
  apiName: "shiftProducedReadings",
  one: {
    object: objProductionShift,
    metadata: {
      apiName: "readings",
      displayName: "readings",
      pluralDisplayName: "readings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTelemetryReading,
    metadata: {
      apiName: "shift",
      displayName: "shift",
      pluralDisplayName: "shift",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "shiftId",
});

export const linkReadingTriggeredFlag = defineLink({
  apiName: "readingTriggeredFlag",
  one: {
    object: objTelemetryReading,
    metadata: {
      apiName: "flags",
      displayName: "flags",
      pluralDisplayName: "flags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnomalyFlag,
    metadata: {
      apiName: "triggeringReading",
      displayName: "triggeringReading",
      pluralDisplayName: "triggeringReading",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "readingId",
});

export const linkGovernorConstrainsActor = defineLink({
  apiName: "governorConstrainsActor",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "constrainedFlags",
      displayName: "constrainedFlags",
      pluralDisplayName: "constrainedFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnomalyFlag,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkOperatorAssignedToShift = defineLink({
  apiName: "operatorAssignedToShift",
  one: {
    object: objOperatorIdentity,
    metadata: {
      apiName: "shifts",
      displayName: "shifts",
      pluralDisplayName: "shifts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionShift,
    metadata: {
      apiName: "assignedOperator",
      displayName: "assignedOperator",
      pluralDisplayName: "assignedOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "identityId",
});

export const linkShiftCoversMaintenance = defineLink({
  apiName: "shiftCoversMaintenance",
  one: {
    object: objProductionShift,
    metadata: {
      apiName: "maintenanceOrders",
      displayName: "maintenanceOrders",
      pluralDisplayName: "maintenanceOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceOrder,
    metadata: {
      apiName: "coveringShift",
      displayName: "coveringShift",
      pluralDisplayName: "coveringShift",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "shiftId",
});

export const actionFlagAnomalousReading = defineCreateObjectAction({
  objectType: objAnomalyFlag,
  apiName: "flag-anomalous-reading",
  displayName: "Flag Anomalous Reading",
  description: "Creates an anomaly flag linked to a telemetry reading that deviates from expected operating parameters.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeAnomaly = defineCreateObjectAction({
  objectType: objAnomalyFlag,
  apiName: "acknowledge-anomaly",
  displayName: "Acknowledge Anomaly",
  description: "Marks an anomaly flag as acknowledged by the responsible plant operator.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceOrder,
  apiName: "schedule-maintenance",
  displayName: "Schedule Maintenance",
  description: "Creates a new maintenance order for plant equipment with a scheduled date and priority.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    equipmentId: reqStr(),
    scheduledDate: reqTs(),
    priorityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceOrder,
  apiName: "complete-maintenance",
  displayName: "Complete Maintenance",
  description: "Marks a maintenance order as completed and records the actual completion time.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    equipmentId: reqStr(),
    scheduledDate: reqTs(),
    priorityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Activates a governor policy to enforce constraints on the coordination actor's autonomous actions.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyName: reqStr(),
    constraintType: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyOperatorIdentity = defineCreateObjectAction({
  objectType: objOperatorIdentity,
  apiName: "verify-operator-identity",
  displayName: "Verify Operator Identity",
  description: "Records a new identity verification event for a plant operator and updates the lastVerifiedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    identityId: reqStr(),
    displayName: reqStr(),
    roleCode: reqStr(),
    certificationLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
