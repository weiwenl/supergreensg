import * as styles from './AllergenTags.styles';

// Text tags on light surfaces; a plain sentence on dark (pills on dark read as noise).
export default function AllergenTags({ allergens, $onDark = false }) {
  if (!allergens || allergens.length === 0) return null;

  if ($onDark) {
    return <styles.OnDark>Contains: {allergens.join(', ')}</styles.OnDark>;
  }

  return (
    <styles.Row>
      {allergens.map((a) => (
        <styles.Tag key={a}>{a}</styles.Tag>
      ))}
    </styles.Row>
  );
}
