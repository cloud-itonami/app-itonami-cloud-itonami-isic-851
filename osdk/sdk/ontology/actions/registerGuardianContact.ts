import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerGuardianContact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contactChannel: {
      displayName: 'ContactChannel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    guardianNameRomaji: {
      displayName: 'GuardianNameRomaji';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastContactedAt: {
      displayName: 'LastContactedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    relationshipType: {
      displayName: 'RelationshipType';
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
   * Creates a new GuardianContact record and links it to an existing StudentRecord, incrementing the student's guardianCount.
   */
  export interface Params {
    readonly contactChannel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guardianNameRomaji: ActionParam.PrimitiveType<'string'>;

    readonly lastContactedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly relationshipType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new GuardianContact record and links it to an existing StudentRecord, incrementing the student's guardianCount.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerGuardianContact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerGuardianContact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new GuardianContact record and links it to an existing StudentRecord, incrementing the student's guardianCount.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contactChannel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} guardianNameRomaji
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastContactedAt]
 * @param {ActionParam.PrimitiveType<"string">} relationshipType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerGuardianContact extends ActionDefinition<registerGuardianContact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerGuardianContact';
    description: "Creates a new GuardianContact record and links it to an existing StudentRecord, incrementing the student's guardianCount.";
    displayName: 'Register Guardian Contact';
    modifiedEntities: {
      GuardianContact: {
        created: true;
        modified: false;
      };
    };
    parameters: registerGuardianContact.ParamsDefinition;
    rid: 'ri.action.register-guardian-contact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-guardian-contact';

    signatures: registerGuardianContact.Signatures;
  };
  apiName: 'registerGuardianContact';
  type: 'action';
  unsanitizedApiName: 'register-guardian-contact';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerGuardianContact: registerGuardianContact = {
  apiName: 'registerGuardianContact',
  type: 'action',
  unsanitizedApiName: 'register-guardian-contact',
  osdkMetadata: $osdkMetadata,
};
