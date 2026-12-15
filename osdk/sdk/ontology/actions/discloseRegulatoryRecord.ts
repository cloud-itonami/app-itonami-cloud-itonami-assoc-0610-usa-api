import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace discloseRegulatoryRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessCount: {
      displayName: 'AccessCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclosureLevel: {
      displayName: 'DisclosureLevel';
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
    isRedacted: {
      displayName: 'IsRedacted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publicationChannel: {
      displayName: 'PublicationChannel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Publishes a regulatory transparency record to the designated channel at the specified disclosure level.
   */
  export interface Params {
    readonly accessCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureLevel: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRedacted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publicationChannel: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a regulatory transparency record to the designated channel at the specified disclosure level.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: discloseRegulatoryRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<discloseRegulatoryRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a regulatory transparency record to the designated channel at the specified disclosure level.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [accessCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} disclosureLevel
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRedacted]
 * @param {ActionParam.PrimitiveType<"string">} publicationChannel
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface discloseRegulatoryRecord extends ActionDefinition<discloseRegulatoryRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'discloseRegulatoryRecord';
    description: 'Publishes a regulatory transparency record to the designated channel at the specified disclosure level.';
    displayName: 'Disclose Regulatory Record';
    modifiedEntities: {
      RegulatoryTransparencyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: discloseRegulatoryRecord.ParamsDefinition;
    rid: 'ri.action.disclose-regulatory-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'disclose-regulatory-record';

    signatures: discloseRegulatoryRecord.Signatures;
  };
  apiName: 'discloseRegulatoryRecord';
  type: 'action';
  unsanitizedApiName: 'disclose-regulatory-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const discloseRegulatoryRecord: discloseRegulatoryRecord = {
  apiName: 'discloseRegulatoryRecord',
  type: 'action',
  unsanitizedApiName: 'disclose-regulatory-record',
  osdkMetadata: $osdkMetadata,
};
