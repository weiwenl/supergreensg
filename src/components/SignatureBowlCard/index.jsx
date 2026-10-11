import AllergenTags from '../AllergenTags';
import MacroBar from '../MacroBar';
import MacroLegend from '../MacroLegend';
import * as styles from './SignatureBowlCard.styles';

export default function SignatureBowlCard({ bowl, selected, onSelect }) {
  return (
    <styles.Card
      type="button"
      role="radio"
      aria-checked={selected}
      $selected={selected}
      onClick={() => onSelect(bowl)}
    >
      <styles.Head>
        <styles.Name>
          {bowl.emoji} {bowl.name}
        </styles.Name>
        <styles.Calories>
          {bowl.cal}
          <styles.Unit>kcal</styles.Unit>
        </styles.Calories>
        <styles.Check $selected={selected} aria-hidden="true">
          <styles.CheckGlyph $selected={selected}>✓</styles.CheckGlyph>
        </styles.Check>
      </styles.Head>

      <MacroBar carbs={bowl.carbs} fat={bowl.fat} protein={bowl.protein} $muted />
      <MacroLegend carbs={bowl.carbs} fat={bowl.fat} protein={bowl.protein} $muted />
      <AllergenTags allergens={bowl.allergens} />
    </styles.Card>
  );
}
