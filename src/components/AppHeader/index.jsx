import ModeTabs from '../ModeTabs';
import * as styles from './AppHeader.styles';

export default function AppHeader({ mode, onModeChange }) {
  return (
    <styles.Header>
      <styles.Inner>
        <styles.BrandPill>Supergreen</styles.BrandPill>
        <styles.Title>Bowl calculator</styles.Title>
        <styles.Subtitle>Calories and macros for every bowl</styles.Subtitle>
        <ModeTabs mode={mode} onChange={onModeChange} />
      </styles.Inner>
    </styles.Header>
  );
}
