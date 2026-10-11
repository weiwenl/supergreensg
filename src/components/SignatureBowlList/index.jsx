import { DATA } from '../../data';
import SignatureBowlCard from '../SignatureBowlCard';
import * as styles from './SignatureBowlList.styles';

export default function SignatureBowlList({ selected, onSelect }) {
  return (
    <>
      <styles.Intro>
        <styles.Instruction>Tap a bowl to see its calories and macros.</styles.Instruction>
        <styles.Note>Base and dressing not included, per Supergreen&rsquo;s menu.</styles.Note>
      </styles.Intro>

      <styles.List role="radiogroup" aria-label="Signature bowls">
        {DATA.signatureBowls.map((bowl) => (
          <SignatureBowlCard
            key={bowl.name}
            bowl={bowl}
            selected={selected?.name === bowl.name}
            onSelect={onSelect}
          />
        ))}
      </styles.List>
    </>
  );
}
