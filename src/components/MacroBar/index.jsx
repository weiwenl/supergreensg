import { MACROS } from '../../theme';
import * as styles from './MacroBar.styles';

// Proportion strip. Inside item cards ($muted) carbs drops from gold to the
// muted #C89010 so gold stays reserved for the header, tabs and total.
export default function MacroBar({ carbs, fat, protein, $muted = false, $onDark = false }) {
  const total = carbs + fat + protein || 1;
  const carbsColor = $muted ? MACROS.carbs.onLight : MACROS.carbs.dot;

  return (
    <styles.Track $onDark={$onDark} aria-hidden="true">
      <styles.Segment $pct={(carbs / total) * 100} $color={carbsColor} $muted={$muted} />
      <styles.Segment $pct={(fat / total) * 100} $color={MACROS.fat.dot} $muted={$muted} />
      <styles.Segment $pct={(protein / total) * 100} $color={MACROS.protein.dot} $muted={$muted} />
    </styles.Track>
  );
}
