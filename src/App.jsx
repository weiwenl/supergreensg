import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import GlobalStyle from './styles/GlobalStyle';
import { useBowlBuilder } from './hooks/useBowlBuilder';
import AppHeader from './components/AppHeader';
import BowlBuilder from './components/BowlBuilder';
import NutritionSummary from './components/NutritionSummary';
import SignatureBowlList from './components/SignatureBowlList';
import * as styles from './App.styles';

export default function App() {
  const [mode, setMode] = useState('preset');
  const [selectedPreset, setSelectedPreset] = useState(null);
  const builder = useBowlBuilder();

  const isPreset = mode === 'preset';
  const hasSelection = isPreset ? Boolean(selectedPreset) : builder.anySelected;
  const totals = isPreset ? selectedPreset : builder.totals;
  const allergens = isPreset ? selectedPreset?.allergens : builder.allergens;

  // Reserve exactly the sheet's height at the bottom of the page.
  const sheetRef = useRef(null);
  const [sheetHeight, setSheetHeight] = useState(0);
  useLayoutEffect(() => {
    const el = sheetRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(([entry]) =>
      setSheetHeight(entry.target.offsetHeight),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (sheetRef.current) setSheetHeight(sheetRef.current.offsetHeight);
  }, [mode, hasSelection]);

  return (
    <>
      <GlobalStyle />
      <styles.Shell>
        <AppHeader mode={mode} onModeChange={setMode} />

        <styles.Main style={{ '--sheet-h': `${hasSelection ? sheetHeight : 0}px` }}>
          <styles.Column
            id={`panel-${mode}`}
            role="tabpanel"
            aria-labelledby={`tab-${mode}`}
            tabIndex={-1}
          >
            {isPreset ? (
              <SignatureBowlList
                selected={selectedPreset}
                onSelect={(bowl) =>
                  setSelectedPreset((prev) => (prev?.name === bowl.name ? null : bowl))
                }
              />
            ) : (
              <BowlBuilder
                qtys={builder.qtys}
                counts={builder.counts}
                onInc={builder.inc}
                onDec={builder.dec}
              />
            )}
          </styles.Column>
        </styles.Main>

        <NutritionSummary
          ref={sheetRef}
          mode={mode}
          totals={totals}
          allergens={allergens}
          requirements={builder.requirements}
          isValid={builder.isValid}
          totalExtras={builder.totalExtras}
          hasSelection={hasSelection}
        />
      </styles.Shell>
    </>
  );
}
