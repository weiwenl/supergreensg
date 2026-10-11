import { MACROS } from '../../theme';
import * as styles from './MacroLegend.styles';

// Dot + label + grams. Labels and values are always textWeak — macro colours
// never carry text on light surfaces (they fail contrast); only the dot does.
export default function MacroLegend({ carbs, fat, protein, serving, $muted = false }) {
  const rows = [
    [MACROS.carbs, carbs, $muted ? MACROS.carbs.onLight : MACROS.carbs.dot],
    [MACROS.fat, fat, MACROS.fat.dot],
    [MACROS.protein, protein, MACROS.protein.dot],
  ];

  return (
    <styles.Row>
      {rows.map(([macro, value, color]) => (
        <styles.Item key={macro.label}>
          <styles.Dot $color={color} aria-hidden="true" />
          {macro.label} <styles.Value>{value} g</styles.Value>
        </styles.Item>
      ))}
      {serving !== undefined && <styles.Serving>{serving} g</styles.Serving>}
    </styles.Row>
  );
}
