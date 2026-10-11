import * as styles from './EmptyState.styles';

export default function EmptyState({ children, $onDark = false }) {
  return <styles.Text $onDark={$onDark}>{children}</styles.Text>;
}
