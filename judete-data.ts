import rawNuts from './nuts3-europe.json' with { type: 'json' };

/**
 * GeoJSON FeatureCollection of Romania's 42 județe (NUTS-3 level).
 * Source: Eurostat GISCO NUTS 2021, 1:20M scale, EPSG:4326.
 * Filtered at module load to keep only RO features.
 */
type RawFeature = {
  type: 'Feature';
  properties: {
    NUTS_ID: string;
    CNTR_CODE: string;
    NAME_LATN: string;
    NUTS_NAME: string;
    LEVL_CODE: number;
  };
  geometry: GeoJSON.Polygon | GeoJSON.MultiPolygon;
};

type RawCollection = {
  type: 'FeatureCollection';
  features: RawFeature[];
};

const all = rawNuts as unknown as RawCollection;

/**
 * Normalize a Romanian name: replace ş→ș, ţ→ț, etc. (NUTS uses old diacritics).
 */
function normName(name: string): string {
  return name.replace(/ş/g, 'ș').replace(/Ş/g, 'Ș').replace(/ţ/g, 'ț').replace(/Ţ/g, 'Ț');
}

const roFeatures = all.features
  .filter((f) => f.properties.CNTR_CODE === 'RO' && f.properties.LEVL_CODE === 3)
  .map((f) => ({
    ...f,
    properties: {
      ...f.properties,
      NAME: normName(f.properties.NAME_LATN || f.properties.NUTS_NAME),
    },
  }));

export const JUDETE: GeoJSON.FeatureCollection = {
  type: 'FeatureCollection',
  features: roFeatures as unknown as GeoJSON.Feature[],
};

/**
 * Compute the centroid of a (Multi)Polygon by averaging all ring vertices.
 * Good enough for placing county labels.
 */
export function centroidOf(geometry: GeoJSON.Polygon | GeoJSON.MultiPolygon): [number, number] {
  let lngSum = 0;
  let latSum = 0;
  let count = 0;
  const rings: number[][][] =
    geometry.type === 'Polygon'
      ? geometry.coordinates
      : geometry.coordinates.flatMap((poly) => poly);
  rings.forEach((ring) => {
    ring.forEach(([lng, lat]) => {
      lngSum += lng;
      latSum += lat;
      count += 1;
    });
  });
  return [latSum / count, lngSum / count];
}
