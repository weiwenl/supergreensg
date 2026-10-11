import AllergenTags from '../AllergenTags';
import MacroBar from '../MacroBar';
import MacroLegend from '../MacroLegend';
import QuantityStepper from '../QuantityStepper';
import * as styles from './IngredientCard.styles';

export default function IngredientCard({ item, qty, onInc, onDec }) {
  const selected = qty > 0;
  const mult = qty || 1;

  return (
    <styles.Card $selected={selected}>
      <styles.Head>
        <styles.TitleBlock>
          <styles.Name>
            {item.emoji ? `${item.emoji} ` : ''}
            {item.name}
          </styles.Name>
          <styles.CaloriesRow>
            <styles.Calories>{item.cal * mult} kcal</styles.Calories>
            {selected && qty > 1 && (
              <styles.QtyNote>
                ({item.cal} × {qty})
              </styles.QtyNote>
            )}
          </styles.CaloriesRow>
        </styles.TitleBlock>
        <QuantityStepper qty={qty} itemName={item.name} onInc={onInc} onDec={onDec} />
      </styles.Head>

      <MacroBar
        carbs={item.carbs * mult}
        fat={item.fat * mult}
        protein={item.protein * mult}
        $muted
      />
      <MacroLegend
        carbs={item.carbs * mult}
        fat={item.fat * mult}
        protein={item.protein * mult}
        serving={item.serving * mult}
        $muted
      />
      <AllergenTags allergens={item.allergens} />
    </styles.Card>
  );
}
