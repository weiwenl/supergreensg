// =============================================================
// Pure nutrition helpers — no React, no JSX.
// Behaviour is identical to the previous inline helpers in App.jsx.
// =============================================================

export const getQty = (qtys, name) => qtys[name] || 0;

export const totalQty = (qtys) => Object.values(qtys).reduce((s, v) => s + v, 0);

// Expand { itemName: qty } into a flat list of full item objects, repeated.
export const expand = (qtys, allItems) => {
  const out = [];
  allItems.forEach((item) => {
    const q = getQty(qtys, item.name);
    for (let i = 0; i < q; i++) out.push(item);
  });
  return out;
};

export const sumTotals = (items) =>
  items.reduce(
    (acc, i) => ({
      cal: acc.cal + i.cal,
      carbs: acc.carbs + i.carbs,
      fat: acc.fat + i.fat,
      protein: acc.protein + i.protein,
    }),
    { cal: 0, carbs: 0, fat: 0, protein: 0 },
  );

export const uniqueAllergens = (items) => [...new Set(items.flatMap((i) => i.allergens))];
