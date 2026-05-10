/**
 * Domain types for the operational planning map.
 */

/**
 * Vehicle the team operates with — used to render the team's icon on
 * the map and in the legend.
 */
export type Vehicle = 'van' | 'truck' | 'car';

/**
 * A team operating in the field.
 */
export type Team = {
  id: string;
  name: string;
  /** Short abbreviation rendered as a badge over the vehicle icon. */
  badge: string;
  color: string;
  vehicle: Vehicle;
  base: {
    label: string;
    lat: number;
    lng: number;
  };
};

/**
 * Type of operational job that can be planned on the map.
 */
export type PinType =
  | 'Installation'
  | 'Service'
  | 'Metrological Verification'
  | 'Constatare'
  | 'Legat cablul'
  | 'Alta interventie';

/**
 * A planned job placed on the map.
 *
 * `day` (YYYY-MM-DD) and `time` (HH:MM) are optional scheduling data
 * the user can fill when creating or editing the pin.
 */
export type Pin = {
  id: string;
  title: string;
  type: PinType;
  note: string;
  day: string;
  time: string;
  lat: number;
  lng: number;
  teamId: string | null;
  createdAt: number;
};
