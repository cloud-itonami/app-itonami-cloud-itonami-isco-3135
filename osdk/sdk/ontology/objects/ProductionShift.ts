import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TelemetryReading } from './TelemetryReading.js';
import type { OperatorIdentity } from './OperatorIdentity.js';
import type { MaintenanceOrder } from './MaintenanceOrder.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProductionShift {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'endHour'
    | 'executionMode'
    | 'governanceStatus'
    | 'identityId'
    | 'isNightShift'
    | 'operatorId'
    | 'shiftDate'
    | 'shiftId'
    | 'startHour'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedOperator: $SingleLinkAccessor<OperatorIdentity>;
    readonly maintenanceOrders: MaintenanceOrder.ObjectSet;
    readonly readings: TelemetryReading.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndHour'
     */
    readonly endHour: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IdentityId'
     */
    readonly identityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsNightShift'
     */
    readonly isNightShift: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorId'
     */
    readonly operatorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShiftDate'
     */
    readonly shiftDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShiftId'
     */
    readonly shiftId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StartHour'
     */
    readonly startHour: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProductionShift, ProductionShift.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionShift.Props = keyof ProductionShift.Props,
  > = $Osdk.Instance<ProductionShift, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionShift.Props = keyof ProductionShift.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProductionShift extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProductionShift';
  primaryKeyApiName: 'shiftId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProductionShift.ObjectSet;
    props: ProductionShift.Props;
    linksType: ProductionShift.Links;
    strictProps: ProductionShift.StrictProps;
    requiredProps: 'shiftId';
    apiName: 'ProductionShift';
    description: 'A scheduled shift window during which a metal production plant operates under a designated operator.';
    displayName: 'Production Shift';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assignedOperator: $ObjectMetadata.Link<OperatorIdentity, false>;
      maintenanceOrders: $ObjectMetadata.Link<MaintenanceOrder, true>;
      readings: $ObjectMetadata.Link<TelemetryReading, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'shiftId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndHour'
       */
      endHour: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IdentityId'
       */
      identityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsNightShift'
       */
      isNightShift: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorId'
       */
      operatorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftDate'
       */
      shiftDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftId'
       */
      shiftId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartHour'
       */
      startHour: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProductionShift';
    status: 'ACTIVE';
    titleProperty: 'shiftId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProductionShift = {
  type: 'object',
  apiName: 'ProductionShift',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'shiftId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProductionShift',
  },
} satisfies ProductionShift & { internalDoNotUseMetadata: { rid: string } } as ProductionShift;
