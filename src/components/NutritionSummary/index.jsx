import { forwardRef } from 'react';
import { MACROS } from '../../theme';
import AllergenTags from '../AllergenTags';
import EmptyState from '../EmptyState';
import MacroBar from '../MacroBar';
import * as styles from './NutritionSummary.styles';

const STATS = [MACROS.carbs, MACROS.fat, MACROS.protein];
const KEYS = ['carbs', 'fat', 'protein'];

// One component: bottom sheet on mobile, sticky aside on wide.
const NutritionSummary = forwardRef(function NutritionSummary(
  { mode, totals, allergens, requirements, isValid, totalExtras, hasSelection },
  ref,
) {
  const emptyCopy =
    mode === 'preset' ? 'Select a bowl to see its totals.' : 'Add items to see your totals.';

  return (
    <styles.Panel ref={ref} $shown={hasSelection} aria-label="Nutrition totals">
      {!hasSelection ? (
        <EmptyState $onDark>{emptyCopy}</EmptyState>
      ) : (
        <>
          <MacroBar
            carbs={totals.carbs}
            fat={totals.fat}
            protein={totals.protein}
            $onDark
          />

          <styles.TotalsRow>
            <styles.TotalBlock>
              <styles.TotalLabel>TOTAL</styles.TotalLabel>
              <styles.TotalValue>
                {totals.cal}
                <styles.TotalUnit>kcal</styles.TotalUnit>
              </styles.TotalValue>
            </styles.TotalBlock>

            <styles.Stats>
              {STATS.map((macro, i) => (
                <styles.Stat key={macro.label}>
                  <styles.StatValue>
                    {totals[KEYS[i]]}
                    <styles.StatUnit>g</styles.StatUnit>
                  </styles.StatValue>
                  <styles.StatLabel>
                    <styles.StatDot $color={macro.onDark} aria-hidden="true" />
                    {macro.label}
                  </styles.StatLabel>
                </styles.Stat>
              ))}
            </styles.Stats>
          </styles.TotalsRow>

          {mode === 'custom' && (
            <styles.Chips>
              {isValid ? (
                <styles.Chip $met>
                  {totalExtras > 0 ? (
                    <>
                      <span>Bowl complete &middot;</span>
                      <styles.ChipExtra>{totalExtras}</styles.ChipExtra>
                      <span>{totalExtras === 1 ? 'extra' : 'extras'}</span>
                    </>
                  ) : (
                    <span>Bowl complete</span>
                  )}
                </styles.Chip>
              ) : (
                requirements.map((r) => {
                  const extra = r.met ? r.current - r.min : 0;
                  return (
                    <styles.Chip key={r.key} $met={r.met}>
                      {r.met ? `✓ ${r.label}` : `${r.label} ${r.current}/${r.min}`}
                      {extra > 0 && <styles.ChipExtra>+{extra}</styles.ChipExtra>}
                    </styles.Chip>
                  );
                })
              )}
            </styles.Chips>
          )}

          <AllergenTags allergens={allergens} $onDark />
        </>
      )}
    </styles.Panel>
  );
});

export default NutritionSummary;
