import { useCallback, useMemo, useState } from 'react';
import { DATA, MINIMUMS } from '../data';
import { expand, sumTotals, totalQty, uniqueAllergens } from '../lib/nutrition';

const EMPTY_QTYS = {
  bases: {},
  proteins: {},
  hotToppings: {},
  coldToppings: {},
  dressings: {},
};

// Holds the "build your own" selection and everything derived from it.
// The maths is lifted from App.jsx unchanged.
export function useBowlBuilder() {
  const [qtys, setQtys] = useState(EMPTY_QTYS);

  const inc = useCallback(
    (section, item) =>
      setQtys((prev) => ({
        ...prev,
        [section]: { ...prev[section], [item.name]: (prev[section][item.name] || 0) + 1 },
      })),
    [],
  );

  const dec = useCallback(
    (section, item) =>
      setQtys((prev) => {
        const next = Math.max(0, (prev[section][item.name] || 0) - 1);
        const updated = { ...prev[section], [item.name]: next };
        if (next === 0) delete updated[item.name];
        return { ...prev, [section]: updated };
      }),
    [],
  );

  const selectedItems = useMemo(
    () => [
      ...expand(qtys.bases, DATA.bases),
      ...expand(qtys.proteins, DATA.proteins),
      ...expand(qtys.hotToppings, DATA.hotToppings),
      ...expand(qtys.coldToppings, DATA.coldToppings),
      ...expand(qtys.dressings, DATA.dressings),
    ],
    [qtys],
  );

  const totals = useMemo(() => sumTotals(selectedItems), [selectedItems]);
  const allergens = useMemo(() => uniqueAllergens(selectedItems), [selectedItems]);

  const counts = useMemo(
    () => ({
      bases: totalQty(qtys.bases),
      proteins: totalQty(qtys.proteins),
      toppings: totalQty(qtys.hotToppings) + totalQty(qtys.coldToppings),
      dressings: totalQty(qtys.dressings),
    }),
    [qtys],
  );

  const requirements = useMemo(
    () => [
      { key: 'bases', label: 'Bases', current: counts.bases, min: MINIMUMS.bases },
      { key: 'toppings', label: 'Toppings', current: counts.toppings, min: MINIMUMS.toppings },
      { key: 'proteins', label: 'Protein', current: counts.proteins, min: MINIMUMS.proteins },
      { key: 'dressings', label: 'Dressing', current: counts.dressings, min: MINIMUMS.dressings },
    ].map((r) => ({ ...r, met: r.current >= r.min })),
    [counts],
  );

  const isValid = requirements.every((r) => r.met);
  const totalExtras = requirements.reduce((sum, r) => sum + (r.met ? r.current - r.min : 0), 0);

  return {
    qtys,
    inc,
    dec,
    counts,
    totals,
    allergens,
    requirements,
    isValid,
    totalExtras,
    hasExtras: totalExtras > 0,
    anySelected: totals.cal > 0,
  };
}
