import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagAnomalousReading {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    description: {
      displayName: 'Description';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flagId: {
      displayName: 'FlagId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAcknowledged: {
      displayName: 'IsAcknowledged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    raisedAt: {
      displayName: 'RaisedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    readingId: {
      displayName: 'ReadingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    relatedReadingId: {
      displayName: 'RelatedReadingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates an anomaly flag linked to a telemetry reading that deviates from expected operating parameters.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly description: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flagId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAcknowledged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly policyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly raisedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly readingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly relatedReadingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly severity: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an anomaly flag linked to a telemetry reading that deviates from expected operating parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagAnomalousReading.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagAnomalousReading.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates an anomaly flag linked to a telemetry reading that deviates from expected operating parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} description
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flagId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAcknowledged]
 * @param {ActionParam.PrimitiveType<"string">} [policyId]
 * @param {ActionParam.PrimitiveType<"timestamp">} raisedAt
 * @param {ActionParam.PrimitiveType<"string">} [readingId]
 * @param {ActionParam.PrimitiveType<"string">} [relatedReadingId]
 * @param {ActionParam.PrimitiveType<"string">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagAnomalousReading extends ActionDefinition<flagAnomalousReading.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagAnomalousReading';
    description: 'Creates an anomaly flag linked to a telemetry reading that deviates from expected operating parameters.';
    displayName: 'Flag Anomalous Reading';
    modifiedEntities: {
      AnomalyFlag: {
        created: true;
        modified: false;
      };
    };
    parameters: flagAnomalousReading.ParamsDefinition;
    rid: 'ri.action.flag-anomalous-reading';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-anomalous-reading';

    signatures: flagAnomalousReading.Signatures;
  };
  apiName: 'flagAnomalousReading';
  type: 'action';
  unsanitizedApiName: 'flag-anomalous-reading';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagAnomalousReading: flagAnomalousReading = {
  apiName: 'flagAnomalousReading',
  type: 'action',
  unsanitizedApiName: 'flag-anomalous-reading',
  osdkMetadata: $osdkMetadata,
};
