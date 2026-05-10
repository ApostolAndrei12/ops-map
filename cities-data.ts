/**
 * Romanian cities shown as zoom-level-gated labels on the map.
 *
 * `tier` controls when a city appears as the user zooms in:
 *   1 = county capitals & major hubs    → visible from zoom ≥ 7.5
 *   2 = secondary cities               → zoom ≥ 8.5
 *   3 = smaller towns                  → zoom ≥ 9.2
 *   4 = villages / communes            → zoom ≥ 10.0
 */
export type City = {
  name: string;
  lat: number;
  lng: number;
  tier: 1 | 2 | 3 | 4;
};

export const CITIES: City[] = [
  // Bucharest
  { name: 'BUCUREȘTI', lat: 44.4268, lng: 26.1025, tier: 1 },

  // Major regional capitals (tier 1)
  { name: 'CLUJ-NAPOCA', lat: 46.7712, lng: 23.6236, tier: 1 },
  { name: 'TIMIȘOARA', lat: 45.7489, lng: 21.2087, tier: 1 },
  { name: 'IAȘI', lat: 47.1585, lng: 27.6014, tier: 1 },
  { name: 'CONSTANȚA', lat: 44.1598, lng: 28.6348, tier: 1 },
  { name: 'CRAIOVA', lat: 44.3302, lng: 23.7949, tier: 1 },
  { name: 'BRAȘOV', lat: 45.6427, lng: 25.5887, tier: 1 },
  { name: 'GALAȚI', lat: 45.4353, lng: 28.008, tier: 1 },
  { name: 'PLOIEȘTI', lat: 44.9367, lng: 26.0123, tier: 1 },
  { name: 'ORADEA', lat: 47.0465, lng: 21.9189, tier: 1 },
  { name: 'BRĂILA', lat: 45.2692, lng: 27.9574, tier: 1 },
  { name: 'ARAD', lat: 46.1866, lng: 21.3123, tier: 1 },
  { name: 'PITEȘTI', lat: 44.8565, lng: 24.8692, tier: 1 },
  { name: 'SIBIU', lat: 45.7983, lng: 24.1255, tier: 1 },
  { name: 'BACĂU', lat: 46.5670, lng: 26.9146, tier: 1 },
  { name: 'TÂRGU MUREȘ', lat: 46.5418, lng: 24.5577, tier: 1 },
  { name: 'BAIA MARE', lat: 47.6573, lng: 23.5797, tier: 1 },
  { name: 'BUZĂU', lat: 45.1500, lng: 26.8333, tier: 1 },
  { name: 'BOTOȘANI', lat: 47.7484, lng: 26.6694, tier: 1 },
  { name: 'SATU MARE', lat: 47.7926, lng: 22.8856, tier: 1 },
  { name: 'PIATRA NEAMȚ', lat: 46.9275, lng: 26.3707, tier: 1 },
  { name: 'RÂMNICU VÂLCEA', lat: 45.0997, lng: 24.3692, tier: 1 },
  { name: 'SUCEAVA', lat: 47.6514, lng: 26.2556, tier: 1 },
  { name: 'DROBETA-TURNU SEVERIN', lat: 44.6269, lng: 22.6597, tier: 1 },
  { name: 'TÂRGOVIȘTE', lat: 44.9248, lng: 25.4561, tier: 1 },
  { name: 'FOCȘANI', lat: 45.6966, lng: 27.1857, tier: 1 },
  { name: 'BISTRIȚA', lat: 47.1316, lng: 24.5008, tier: 1 },
  { name: 'TULCEA', lat: 45.1875, lng: 28.8050, tier: 1 },
  { name: 'REȘIȚA', lat: 45.2982, lng: 21.8855, tier: 1 },
  { name: 'SLATINA', lat: 44.4268, lng: 24.3692, tier: 1 },
  { name: 'CĂLĂRAȘI', lat: 44.2061, lng: 27.3306, tier: 1 },
  { name: 'GIURGIU', lat: 43.9037, lng: 25.9700, tier: 1 },
  { name: 'ALBA IULIA', lat: 46.0666, lng: 23.5800, tier: 1 },
  { name: 'DEVA', lat: 45.8829, lng: 22.9006, tier: 1 },
  { name: 'ZALĂU', lat: 47.1932, lng: 23.0570, tier: 1 },
  { name: 'SFÂNTU GHEORGHE', lat: 45.8628, lng: 25.7869, tier: 1 },
  { name: 'TÂRGU JIU', lat: 45.0418, lng: 23.2729, tier: 1 },
  { name: 'MIERCUREA CIUC', lat: 46.3589, lng: 25.8050, tier: 1 },
  { name: 'ALEXANDRIA', lat: 43.9747, lng: 25.3334, tier: 1 },
  { name: 'VASLUI', lat: 46.6406, lng: 27.7283, tier: 1 },
  { name: 'SLOBOZIA', lat: 44.5638, lng: 27.3669, tier: 1 },

  // Tier 2 — secondary cities (appear at higher zoom)
  { name: 'ROMAN', lat: 46.9256, lng: 26.9277, tier: 2 },
  { name: 'BÂRLAD', lat: 46.2261, lng: 27.6678, tier: 2 },
  { name: 'TURDA', lat: 46.5669, lng: 23.7858, tier: 2 },
  { name: 'DEJ', lat: 47.1421, lng: 23.8742, tier: 2 },
  { name: 'CÂMPULUNG', lat: 45.2683, lng: 25.0463, tier: 2 },
  { name: 'CURTEA DE ARGEȘ', lat: 45.1394, lng: 24.6776, tier: 2 },
  { name: 'MEDIAȘ', lat: 46.1635, lng: 24.3528, tier: 2 },
  { name: 'FĂGĂRAȘ', lat: 45.8416, lng: 24.9722, tier: 2 },
  { name: 'HUNEDOARA', lat: 45.7475, lng: 22.9075, tier: 2 },
  { name: 'PETROȘANI', lat: 45.4136, lng: 23.3725, tier: 2 },
  { name: 'LUGOJ', lat: 45.6906, lng: 21.9036, tier: 2 },
  { name: 'CARANSEBEȘ', lat: 45.4170, lng: 22.2206, tier: 2 },
  { name: 'CAMPIA TURZII', lat: 46.5500, lng: 23.8833, tier: 2 },
  { name: 'GHERLA', lat: 47.0297, lng: 23.9114, tier: 2 },
  { name: 'SIGHETU MARMAȚIEI', lat: 47.9272, lng: 23.8908, tier: 2 },
  { name: 'BORȘA', lat: 47.6553, lng: 24.6692, tier: 2 },
  { name: 'CARACAL', lat: 44.1131, lng: 24.3433, tier: 2 },
  { name: 'CALAFAT', lat: 43.9886, lng: 22.9356, tier: 2 },
  { name: 'BĂILEȘTI', lat: 44.0283, lng: 23.3450, tier: 2 },
  { name: 'BOTOȘANI', lat: 47.7484, lng: 26.6694, tier: 2 },
  { name: 'DOROHOI', lat: 47.9542, lng: 26.4006, tier: 2 },
  { name: 'PAȘCANI', lat: 47.2497, lng: 26.7283, tier: 2 },
  { name: 'RĂDĂUȚI', lat: 47.8425, lng: 25.9181, tier: 2 },
  { name: 'CÂMPULUNG MOLDOVENESC', lat: 47.5283, lng: 25.5628, tier: 2 },
  { name: 'ONEȘTI', lat: 46.2336, lng: 26.7708, tier: 2 },
  { name: 'MOINEȘTI', lat: 46.4761, lng: 26.4853, tier: 2 },
  { name: 'TECUCI', lat: 45.8489, lng: 27.4297, tier: 2 },
  { name: 'MANGALIA', lat: 43.8167, lng: 28.5833, tier: 2 },
  { name: 'MEDGIDIA', lat: 44.2539, lng: 28.2772, tier: 2 },
  { name: 'NĂVODARI', lat: 44.3158, lng: 28.6033, tier: 2 },
  { name: 'CERNAVODĂ', lat: 44.3417, lng: 28.0331, tier: 2 },
  { name: 'BICAZ', lat: 46.9094, lng: 26.0789, tier: 2 },
  { name: 'CÂMPINA', lat: 45.1267, lng: 25.7311, tier: 2 },
  { name: 'SINAIA', lat: 45.3506, lng: 25.5475, tier: 2 },
  { name: 'PREDEAL', lat: 45.5078, lng: 25.5736, tier: 2 },
  { name: 'TÂRNĂVENI', lat: 46.3325, lng: 24.2825, tier: 2 },
  { name: 'SIGHIȘOARA', lat: 46.2197, lng: 24.7928, tier: 2 },
  { name: 'REGHIN', lat: 46.7747, lng: 24.7050, tier: 2 },
  { name: 'BLAJ', lat: 46.1758, lng: 23.9175, tier: 2 },
  { name: 'AIUD', lat: 46.3108, lng: 23.7222, tier: 2 },
  { name: 'SEBEȘ', lat: 45.9572, lng: 23.5708, tier: 2 },
  { name: 'CUGIR', lat: 45.8367, lng: 23.3672, tier: 2 },
  { name: 'BEIUS', lat: 46.6708, lng: 22.3478, tier: 2 },
  { name: 'SALONTA', lat: 46.7903, lng: 21.6489, tier: 2 },
  { name: 'MARGHITA', lat: 47.3500, lng: 22.3458, tier: 2 },
  { name: 'CAREI', lat: 47.6856, lng: 22.4631, tier: 2 },
  { name: 'NEGREȘTI-OAȘ', lat: 47.8742, lng: 23.4222, tier: 2 },
  { name: 'JIBOU', lat: 47.2603, lng: 23.2547, tier: 2 },
  { name: 'ȘIMLEU SILVANIEI', lat: 47.2342, lng: 22.7972, tier: 2 },
  { name: 'CURTICI', lat: 46.3433, lng: 21.2747, tier: 2 },
  { name: 'INEU', lat: 46.4317, lng: 21.8389, tier: 2 },
  { name: 'LIPOVA', lat: 46.0917, lng: 21.6961, tier: 2 },
  { name: 'JIMBOLIA', lat: 45.7917, lng: 20.7156, tier: 2 },
  { name: 'SÂNNICOLAU MARE', lat: 46.0667, lng: 20.6333, tier: 2 },
  { name: 'BUZIAȘ', lat: 45.6483, lng: 21.6053, tier: 2 },
  { name: 'ORȘOVA', lat: 44.7256, lng: 22.3950, tier: 2 },
  { name: 'BĂILE HERCULANE', lat: 44.8767, lng: 22.4150, tier: 2 },
  { name: 'MOTRU', lat: 44.8025, lng: 22.9714, tier: 2 },
  { name: 'ROVINARI', lat: 44.9092, lng: 23.1822, tier: 2 },
  { name: 'HOREZU', lat: 45.1442, lng: 23.9922, tier: 2 },
  { name: 'BREZOI', lat: 45.3433, lng: 24.2467, tier: 2 },
  { name: 'OLTENIȚA', lat: 44.0867, lng: 26.6378, tier: 2 },
  { name: 'TURNU MĂGURELE', lat: 43.7517, lng: 24.8692, tier: 2 },
  { name: 'ROȘIORI DE VEDE', lat: 44.1183, lng: 24.9914, tier: 2 },
  { name: 'ZIMNICEA', lat: 43.6597, lng: 25.3686, tier: 2 },
  { name: 'URZICENI', lat: 44.7167, lng: 26.6422, tier: 2 },
  { name: 'FETEȘTI', lat: 44.3833, lng: 27.8333, tier: 2 },
  { name: 'BUFTEA', lat: 44.5500, lng: 25.9500, tier: 2 },
  { name: 'OTOPENI', lat: 44.5500, lng: 26.0667, tier: 2 },
  { name: 'POPEȘTI-LEORDENI', lat: 44.3833, lng: 26.1667, tier: 2 },
  { name: 'CHITILA', lat: 44.5167, lng: 25.9833, tier: 2 },
  { name: 'VOLUNTARI', lat: 44.4922, lng: 26.1772, tier: 2 },
  { name: 'BUHUȘI', lat: 46.7164, lng: 26.7008, tier: 2 },
  { name: 'COMĂNEȘTI', lat: 46.4283, lng: 26.4314, tier: 2 },
  { name: 'HUSI', lat: 46.6753, lng: 28.0608, tier: 2 },
  { name: 'NEGREȘTI', lat: 46.8364, lng: 27.4253, tier: 2 },
  { name: 'ADJUD', lat: 46.1014, lng: 27.1737, tier: 2 },
  { name: 'PANCIU', lat: 45.9028, lng: 27.0789, tier: 2 },
  { name: 'MĂRĂȘEȘTI', lat: 45.8783, lng: 27.2308, tier: 2 },
  { name: 'RÂMNICU SĂRAT', lat: 45.3833, lng: 27.0500, tier: 2 },
  { name: 'BABADAG', lat: 44.8917, lng: 28.7128, tier: 2 },
  { name: 'MĂCIN', lat: 45.2497, lng: 28.1419, tier: 2 },
  { name: 'CISNĂDIE', lat: 45.7136, lng: 24.1531, tier: 2 },
  { name: 'AVRIG', lat: 45.7211, lng: 24.3886, tier: 2 },
  { name: 'AGNITA', lat: 45.9772, lng: 24.6233, tier: 2 },
  { name: 'CODLEA', lat: 45.7028, lng: 25.4475, tier: 2 },
  { name: 'SĂCELE', lat: 45.6178, lng: 25.7019, tier: 2 },
  { name: 'ZĂRNEȘTI', lat: 45.5575, lng: 25.3275, tier: 2 },
  { name: 'RUPEA', lat: 46.0392, lng: 25.2189, tier: 2 },
  { name: 'COVASNA', lat: 45.8492, lng: 26.1789, tier: 2 },
  { name: 'TÂRGU SECUIESC', lat: 46.0008, lng: 26.1369, tier: 2 },
  { name: 'BĂLAN', lat: 46.6444, lng: 25.7944, tier: 2 },
  { name: 'TOPLIȚA', lat: 46.9258, lng: 25.3431, tier: 2 },
  { name: 'ODORHEIU SECUIESC', lat: 46.3036, lng: 25.2950, tier: 2 },
  { name: 'GHEORGHENI', lat: 46.7197, lng: 25.6033, tier: 2 },
  { name: 'COMARNIC', lat: 45.2492, lng: 25.6378, tier: 2 },
  { name: 'BUȘTENI', lat: 45.4081, lng: 25.5417, tier: 2 },
  { name: 'AZUGA', lat: 45.4506, lng: 25.5556, tier: 2 },
  { name: 'BREAZA', lat: 45.1853, lng: 25.6611, tier: 2 },
  { name: 'MIZIL', lat: 45.0103, lng: 26.4317, tier: 2 },
  { name: 'PUCIOASA', lat: 45.0750, lng: 25.4275, tier: 2 },
  { name: 'MORENI', lat: 44.9836, lng: 25.6492, tier: 2 },
  { name: 'TITU', lat: 44.6667, lng: 25.5500, tier: 2 },
  { name: 'COSTEȘTI', lat: 44.6708, lng: 24.8814, tier: 2 },
  { name: 'TOPOLOVENI', lat: 44.8136, lng: 25.0742, tier: 2 },
  { name: 'MIOVENI', lat: 44.9367, lng: 24.9486, tier: 2 },
  { name: 'BĂBENI', lat: 44.9694, lng: 24.2272, tier: 2 },
  { name: 'BRĂDEȘTI', lat: 44.4400, lng: 23.6789, tier: 2 },

  // ── TIER 3 — smaller towns (NO duplicates from tier 1 or 2) ───────────
  { name: 'PETRILA', lat: 45.4500, lng: 23.4167, tier: 3 },
  { name: 'VULCAN', lat: 45.3833, lng: 23.2667, tier: 3 },
  { name: 'LUPENI', lat: 45.3583, lng: 23.2333, tier: 3 },
  { name: 'FĂLTICENI', lat: 47.4592, lng: 26.2967, tier: 3 },
  { name: 'GURA HUMORULUI', lat: 47.5575, lng: 25.8869, tier: 3 },
  { name: 'VATRA DORNEI', lat: 47.3508, lng: 25.3625, tier: 3 },
  { name: 'SIRET', lat: 47.9500, lng: 26.0667, tier: 3 },
  { name: 'HÂRLĂU', lat: 47.4286, lng: 26.8986, tier: 3 },
  { name: 'TÂRGU FRUMOS', lat: 47.2072, lng: 27.0014, tier: 3 },
  { name: 'VICTORIA', lat: 45.7303, lng: 24.6906, tier: 3 },
  { name: 'BECLEAN', lat: 47.1833, lng: 24.1833, tier: 3 },
  { name: 'NĂSĂUD', lat: 47.2833, lng: 24.4000, tier: 3 },
  { name: 'VIȘEU DE SUS', lat: 47.7167, lng: 24.4167, tier: 3 },
  { name: 'LUDUȘ', lat: 46.4792, lng: 24.0944, tier: 3 },
  { name: 'SOVATA', lat: 46.5975, lng: 25.0750, tier: 3 },
  { name: 'URZICENI', lat: 44.7167, lng: 26.6422, tier: 3 },
  { name: 'ROVINARI', lat: 44.9092, lng: 23.1822, tier: 3 },
  { name: 'MOTRU', lat: 44.8025, lng: 22.9714, tier: 3 },
  { name: 'HOREZU', lat: 45.1442, lng: 23.9922, tier: 3 },
  { name: 'BREAZA', lat: 45.1853, lng: 25.6611, tier: 3 },
  { name: 'MIOVENI', lat: 44.9367, lng: 24.9486, tier: 3 },
  { name: 'BĂBENI', lat: 44.9694, lng: 24.2272, tier: 3 },
  { name: 'BRĂDEȘTI', lat: 44.4400, lng: 23.6789, tier: 3 },
  { name: 'DEVA', lat: 45.8829, lng: 22.9006, tier: 3 },

  // ── TIER 4 — villages & communes (only at very high zoom) ───────────────
  { name: 'POIANA BRAȘOV', lat: 45.5992, lng: 25.5500, tier: 4 },
  { name: 'BRAN', lat: 45.5117, lng: 25.3628, tier: 4 },
  { name: 'RÂȘNOV', lat: 45.5883, lng: 25.4617, tier: 4 },
  { name: 'GHIMBAV', lat: 45.6667, lng: 25.4833, tier: 4 },
  { name: 'CRISTIAN', lat: 45.7333, lng: 25.5167, tier: 4 },
  { name: 'HĂRMAN', lat: 45.6667, lng: 25.6667, tier: 4 },
  { name: 'BOD', lat: 45.7167, lng: 25.6333, tier: 4 },
  { name: 'FELDIOARA', lat: 45.7667, lng: 25.5833, tier: 4 },
  { name: 'RUCĂR', lat: 45.3900, lng: 25.1644, tier: 4 },
  { name: 'BRAGADIRU', lat: 44.3667, lng: 25.9833, tier: 4 },
  { name: 'MĂGURELE', lat: 44.3500, lng: 26.0167, tier: 4 },
  { name: 'JILAVA', lat: 44.3667, lng: 26.0833, tier: 4 },
  { name: 'PANTELIMON', lat: 44.4500, lng: 26.2500, tier: 4 },
  { name: 'BERCENI', lat: 44.3833, lng: 26.1500, tier: 4 },
  { name: 'GLINA', lat: 44.4000, lng: 26.2167, tier: 4 },
  { name: 'CLINCENI', lat: 44.3833, lng: 25.9333, tier: 4 },
  { name: 'CORNETU', lat: 44.4000, lng: 25.9667, tier: 4 },
  { name: 'CHITILA', lat: 44.5167, lng: 25.9833, tier: 4 },
  { name: 'DRAGOSLAVELE', lat: 45.3167, lng: 25.1500, tier: 4 },
  { name: 'MOIECIU', lat: 45.5167, lng: 25.3000, tier: 4 },
  { name: 'CÂMPU LUI NEAG', lat: 45.3333, lng: 22.9167, tier: 4 },
  { name: 'URICANI', lat: 45.3428, lng: 23.1500, tier: 4 },
  { name: 'ANINOASA', lat: 45.4000, lng: 23.3500, tier: 4 },
  { name: 'FILAȘI', lat: 44.5500, lng: 23.5167, tier: 4 },
  { name: 'SEGARCEA', lat: 44.0972, lng: 23.7406, tier: 4 },
  { name: 'PECICA', lat: 46.1628, lng: 21.0764, tier: 4 },
  { name: 'SALCEA', lat: 47.6667, lng: 26.3500, tier: 4 },
  { name: 'LITENI', lat: 47.5333, lng: 26.1333, tier: 4 },
  { name: 'VLĂHIȚA', lat: 46.3500, lng: 25.5333, tier: 4 },
  { name: 'CRISTURU SECUIESC', lat: 46.2886, lng: 25.0361, tier: 4 },
  { name: 'DUMBRĂVENI', lat: 46.2272, lng: 24.5783, tier: 4 },
  { name: 'IERNUT', lat: 46.4500, lng: 24.2333, tier: 4 },
  { name: 'SÂNGEORGIU DE MUREȘ', lat: 46.5333, lng: 24.6167, tier: 4 },
  { name: 'SÂNGEORZ-BĂI', lat: 47.3667, lng: 24.6667, tier: 4 },
  { name: 'NĂSĂUD', lat: 47.2833, lng: 24.4000, tier: 4 },
  { name: 'CAVNIC', lat: 47.6667, lng: 23.8833, tier: 4 },
  { name: 'FIERBINȚI-TÂRG', lat: 44.6333, lng: 26.6000, tier: 4 },
  { name: 'VLĂDENI', lat: 44.4500, lng: 26.7000, tier: 4 },
];

/**
 * Returns the maximum city tier visible at a given zoom level.
 * tier 0 = no cities.
 *
 * Thresholds for a Romania-wide view on 16:9:
 *   z < 7.5  → 0 (only județ names)
 *   z < 8.5  → 1 (county capitals)
 *   z < 9.2  → 2 (secondary cities)
 *   z < 10.0 → 3 (smaller towns)
 *   z ≥ 10.0 → 4 (villages)
 */
/**
 * City tier gates calibrated so:
 *   - First zoom step  → no cities yet (still clean county view)
 *   - Second zoom step → county capitals appear
 *   - Third zoom step  → secondary cities added
 *   - Fourth zoom step → small towns added
 *   - Fifth+ zoom      → villages / communes
 *
 * Romania fits at roughly z=7.0 on a 16:9 screen.
 * Each "+" click adds 0.5 zoom, so:
 *   z=7.0 = overview     → tier 0
 *   z=7.5 = 1st click    → tier 0 (still clean)
 *   z=8.0 = 2nd click    → tier 1 (capitals)
 *   z=8.5 = 3rd click    → tier 2 (secondary)
 *   z=9.0 = 4th click    → tier 3 (towns)
 *   z=9.5+ = 5th+ click  → tier 4 (villages)
 */
export function maxTierForZoom(zoom: number): 0 | 1 | 2 | 3 | 4 {
  if (zoom < 8.0) return 0;
  if (zoom < 8.5) return 1;
  if (zoom < 9.0) return 2;
  if (zoom < 9.5) return 3;
  return 4;
}
