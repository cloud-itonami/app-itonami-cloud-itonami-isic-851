import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveStaffShift {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposedEndDate: {
      displayName: 'ProposedEndDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    proposedStartDate: {
      displayName: 'ProposedStartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    staffRole: {
      displayName: 'StaffRole';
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
   * Marks a StaffShiftProposal as approved after Governor review, only if the proposal passed all hard checks and the current rollout phase permits staff-shift proposals.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposedEndDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly proposedStartDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly staffRole: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a StaffShiftProposal as approved after Governor review, only if the proposal passed all hard checks and the current rollout phase permits staff-shift proposals.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveStaffShift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveStaffShift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a StaffShiftProposal as approved after Governor review, only if the proposal passed all hard checks and the current rollout phase permits staff-shift proposals.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedEndDate
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedStartDate
 * @param {ActionParam.PrimitiveType<"string">} staffRole
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveStaffShift extends ActionDefinition<approveStaffShift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveStaffShift';
    description: 'Marks a StaffShiftProposal as approved after Governor review, only if the proposal passed all hard checks and the current rollout phase permits staff-shift proposals.';
    displayName: 'Approve Staff Shift';
    modifiedEntities: {
      StaffShiftProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: approveStaffShift.ParamsDefinition;
    rid: 'ri.action.approve-staff-shift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-staff-shift';

    signatures: approveStaffShift.Signatures;
  };
  apiName: 'approveStaffShift';
  type: 'action';
  unsanitizedApiName: 'approve-staff-shift';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveStaffShift: approveStaffShift = {
  apiName: 'approveStaffShift',
  type: 'action',
  unsanitizedApiName: 'approve-staff-shift',
  osdkMetadata: $osdkMetadata,
};
