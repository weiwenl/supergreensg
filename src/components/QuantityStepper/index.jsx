import * as styles from './QuantityStepper.styles';

// − count + . The "−" and count keep their space at all times so adding an item
// never shifts the layout; they only fade in.
export default function QuantityStepper({ qty, itemName, onInc, onDec }) {
  const active = qty > 0;

  return (
    <styles.Wrap>
      <styles.HitArea
        type="button"
        $shown={active}
        tabIndex={active ? 0 : -1}
        aria-hidden={active ? undefined : true}
        aria-label={`Remove one ${itemName}`}
        onClick={onDec}
      >
        <styles.Circle aria-hidden="true">−</styles.Circle>
      </styles.HitArea>

      <styles.Count $shown={active} aria-hidden={active ? undefined : true}>
        {active ? qty : 0}
      </styles.Count>

      <styles.HitArea type="button" $shown aria-label={`Add ${itemName}`} onClick={onInc}>
        <styles.Circle $filled={active} aria-hidden="true">
          +
        </styles.Circle>
      </styles.HitArea>
    </styles.Wrap>
  );
}
