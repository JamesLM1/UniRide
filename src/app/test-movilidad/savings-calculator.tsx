'use client';

import {useState, type FormEvent} from 'react';
import {ArrowRight, Calculator, Wallet} from 'lucide-react';
import {LeadForm} from '@/components/lead-form';
import {calculateCampusSavings, money} from '@/lib/calculations.mjs';
import styles from './page.module.css';

export function SavingsCalculator() {
  const [result, setResult] = useState<ReturnType<typeof calculateCampusSavings> | null>(null);
  const [error, setError] = useState('');

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    try {
      setResult(calculateCampusSavings({
        dailyCost: String(data.get('dailyCost') ?? ''),
        attendanceDays: String(data.get('attendanceDays') ?? ''),
      }));
      setError('');
    } catch (problem) {
      setResult(null);
      setError(problem instanceof Error ? problem.message : 'Revisa el gasto diario y los días ingresados.');
    }
  }

  return (
    <section className={styles.savings} id="calcular-ahorro" aria-labelledby="savings-title" tabIndex={-1}>
      <div className={styles.savingsWrap}>
        <div className={styles.savingsIntro}>
          <h2 id="savings-title">¿Cuánto podrías <span>ahorrar al mes?</span></h2>
          <p>Ingresa lo que pagas para ir y volver del campus. Compara tu gasto actual con un escenario en el que compartir el viaje con UniRide te cuesta la mitad.</p>
        </div>
        <div className={styles.savingsGrid}>
          <form className={styles.calculator} onSubmit={calculate} onChange={() => {setResult(null); setError('');}}>
            <h3><Calculator size={22} aria-hidden="true" /> Tu presupuesto de movilidad</h3>
            <div className={styles.costInputs}>
              <label>
                Gasto diario en pasajes (S/)
                <input name="dailyCost" inputMode="decimal" maxLength={7} placeholder="Ej. 12,50" required />
                <span>Incluye ida, vuelta y transbordos.</span>
              </label>
              <label>
                Días que vas al campus al mes
                <input name="attendanceDays" type="number" inputMode="numeric" min={1} max={31} step={1} placeholder="Ej. 20" required />
                <span>Ingresa entre 1 y 31 días.</span>
              </label>
            </div>
            {error && <p className={styles.calculatorError} role="alert">{error}</p>}
            <button type="submit" className={styles.primary}>Ver mi ahorro mensual <ArrowRight size={18} aria-hidden="true" /></button>
          </form>
          <div className={styles.savingsResult} aria-live="polite" aria-atomic="true">
            <span className={styles.walletIcon}><Wallet size={24} aria-hidden="true" /></span>
            <h3>Ahorro mensual estimado</h3>
            {result ? (
              <>
                <strong className={styles.amount}>{money(result.difference)}</strong>
                <dl className={styles.comparison}>
                  <div>
                    <dt>Tu gasto actual</dt><dd>{money(result.currentMonthly)}</dd>
                    <span className={styles.bar} aria-hidden="true"><span className={result.currentMonthly ? styles.fullBar : undefined} /></span>
                  </div>
                  <div>
                    <dt>Escenario con UniRide</dt><dd>{money(result.sharedMonthly)}</dd>
                    <span className={styles.bar} aria-hidden="true"><span className={result.sharedMonthly ? styles.halfBar : undefined} /></span>
                  </div>
                </dl>
              </>
            ) : (
              <p className={styles.resultEmpty}>Ingresa tus datos para comparar cuánto pagarías al mes en cada escenario.</p>
            )}
            <p className={styles.estimateNote}>Simulación con un costo 50 % menor. El costo real depende de la ruta y del aporte acordado.</p>
          </div>
        </div>
        <details className={styles.contact}>
          <summary>Recibir novedades de UniRide (opcional)</summary>
          <LeadForm source="web" />
        </details>
      </div>
    </section>
  );
}
