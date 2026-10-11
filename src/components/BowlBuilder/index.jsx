import { DATA, MINIMUMS } from '../../data';
import { getQty } from '../../lib/nutrition';
import BuilderSection from '../BuilderSection';
import IngredientCard from '../IngredientCard';
import RequirementStatus from '../RequirementStatus';
import * as styles from './BowlBuilder.styles';

const SECTIONS = [
  { key: 'bases', title: 'Bases' },
  { key: 'proteins', title: 'Protein' },
  { key: 'hotToppings', title: 'Hot toppings' },
  { key: 'coldToppings', title: 'Cold toppings' },
  { key: 'dressings', title: 'Dressing' },
];

// Hot and cold toppings share one count, so they share one status.
const statusFor = (key, counts) => {
  if (key === 'hotToppings' || key === 'coldToppings') {
    return { current: counts.toppings, min: MINIMUMS.toppings, noun: 'toppings' };
  }
  if (key === 'bases') return { current: counts.bases, min: MINIMUMS.bases };
  if (key === 'proteins') return { current: counts.proteins, min: MINIMUMS.proteins };
  return { current: counts.dressings, min: MINIMUMS.dressings };
};

export default function BowlBuilder({ qtys, counts, onInc, onDec }) {
  return (
    <>
      <styles.Requirements>
        Minimum: {MINIMUMS.bases} bases &middot; {MINIMUMS.toppings} toppings &middot;{' '}
        {MINIMUMS.proteins} protein &middot; {MINIMUMS.dressings} dressing
      </styles.Requirements>

      {SECTIONS.map(({ key, title }) => (
        <BuilderSection
          key={key}
          title={title}
          status={<RequirementStatus {...statusFor(key, counts)} />}
        >
          {DATA[key].map((item) => (
            <IngredientCard
              key={item.name}
              item={item}
              qty={getQty(qtys[key], item.name)}
              onInc={() => onInc(key, item)}
              onDec={() => onDec(key, item)}
            />
          ))}
        </BuilderSection>
      ))}
    </>
  );
}
