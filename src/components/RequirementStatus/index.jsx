import * as styles from './RequirementStatus.styles';

// "0 of 2" → "✓ 2" → "✓ 3 +1 extra". Used in section headers only.
export default function RequirementStatus({ current, min, noun }) {
  const met = current >= min;
  const extra = met ? current - min : 0;
  const suffix = noun ? ` ${noun}` : '';

  return (
    <styles.Wrap>
      <styles.Main $met={met}>
        {met ? `✓ ${current}${suffix}` : `${current} of ${min}${suffix}`}
      </styles.Main>
      {extra > 0 && <styles.Extra> +{extra} extra</styles.Extra>}
    </styles.Wrap>
  );
}
