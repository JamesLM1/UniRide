import type {Metadata} from 'next';
import {Clock3, MapPin, Wallet} from 'lucide-react';
import {SavingsCalculator} from './savings-calculator';
import {MobilityQuiz} from './mobility-quiz';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Test gratuito de movilidad universitaria',
  description: 'Conoce tus hábitos de traslado al campus y estima cuánto podrías ahorrar al compartir tus viajes con UniRide.',
  alternates: {canonical: '/test-movilidad'},
};

const topics = [
  {Icon: MapPin, label: 'Tu ruta'},
  {Icon: Clock3, label: 'Tu tiempo'},
  {Icon: Wallet, label: 'Tus gastos'},
];

export default function MobilityTestPage() {
  return (
    <main id="contenido" className={styles.landing}>
      <section className={styles.hero} aria-labelledby="test-title">
        <div className={styles.heroGrid}>
          <div className={styles.intro}>
            <p className={styles.kicker}>Test gratuito de UniRide</p>
            <h1 id="test-title">¿Qué tan estresante es <span>llegar a tu universidad?</span></h1>
            <p className={styles.lead}>Cuéntanos cómo llegas al campus. Al terminar, revisa qué puedes mejorar y calcula cuánto podrías ahorrar al compartir tus viajes.</p>
            <ul className={styles.topics}>
              {topics.map(({Icon, label}) => <li key={label}><Icon size={18} aria-hidden="true" /> {label}</li>)}
            </ul>
          </div>
          <MobilityQuiz />
        </div>
      </section>
      <SavingsCalculator />
    </main>
  );
}
