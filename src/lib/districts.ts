export const districtNames: Record<string, string> = {
  I: 'Budavár',
  II: 'Rózsadomb',
  III: 'Óbuda',
  IV: 'Újpest',
  V: 'Belváros',
  VI: 'Terézváros',
  VII: 'Erzsébetváros',
  VIII: 'Józsefváros',
  IX: 'Ferencváros',
  X: 'Kőbánya',
  XI: 'Újbuda',
  XII: 'Hegyvidék',
  XIII: 'Angyalföld',
  XIV: 'Zugló',
  XV: 'Rákospalota',
  XVI: 'Mátyásföld',
  XVII: 'Rákosmente',
  XVIII: 'Pestszentlőrinc',
  XIX: 'Kispest',
  XX: 'Pesterzsébet',
  XXI: 'Csepel',
  XXII: 'Budafok',
  XXIII: 'Soroksár',
};
export const districtOrder = Object.keys(districtNames);

const buda = ['I', 'II', 'III', 'XI', 'XII', 'XXII'];
export const isBuda = (district: string | null) => district !== null && buda.includes(district);
