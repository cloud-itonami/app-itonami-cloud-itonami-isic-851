import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runGovernorPipeline {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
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
    hardCheckFailures: {
      displayName: 'HardCheckFailures';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isTerminal: {
      displayName: 'IsTerminal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sessionOpenedAt: {
      displayName: 'SessionOpenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    trustScore: {
      displayName: 'TrustScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Initiates a GovernorSession and advances it through propose → advise → govern → decide stages, applying the three HARD checks (student verified, effect is propose, scope exclusion)
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hardCheckFailures: ActionParam.PrimitiveType<'integer'>;

    readonly isTerminal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sessionOpenedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly trustScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a GovernorSession and advances it through propose → advise → govern → decide stages, applying the three HARD checks (student verified, effect is propose, scope exclusion)
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runGovernorPipeline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runGovernorPipeline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a GovernorSession and advances it through propose → advise → govern → decide stages, applying the three HARD checks (student verified, effect is propose, scope exclusion)
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentPhase
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} hardCheckFailures
 * @param {ActionParam.PrimitiveType<"boolean">} [isTerminal]
 * @param {ActionParam.PrimitiveType<"timestamp">} [sessionOpenedAt]
 * @param {ActionParam.PrimitiveType<"double">} trustScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runGovernorPipeline extends ActionDefinition<runGovernorPipeline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runGovernorPipeline';
    description: 'Initiates a GovernorSession and advances it through propose → advise → govern → decide stages, applying the three HARD checks (student verified, effect is propose, scope exclusion)';
    displayName: 'Run Governor Pipeline';
    modifiedEntities: {
      GovernorSession: {
        created: true;
        modified: false;
      };
    };
    parameters: runGovernorPipeline.ParamsDefinition;
    rid: 'ri.action.run-governor-pipeline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-governor-pipeline';

    signatures: runGovernorPipeline.Signatures;
  };
  apiName: 'runGovernorPipeline';
  type: 'action';
  unsanitizedApiName: 'run-governor-pipeline';
  osdkMetadata: typeof $osdkMetadata;
}

export const runGovernorPipeline: runGovernorPipeline = {
  apiName: 'runGovernorPipeline',
  type: 'action',
  unsanitizedApiName: 'run-governor-pipeline',
  osdkMetadata: $osdkMetadata,
};
