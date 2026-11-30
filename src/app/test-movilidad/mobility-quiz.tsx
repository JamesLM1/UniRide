'use client';

import {useEffect, useRef, useState, type FormEvent} from 'react';
import {ArrowDown, ArrowLeft, ArrowRight, CheckCircle2, RotateCcw} from 'lucide-react';
import {difficultyTips, questions} from './quiz-questions';
import styles from './page.module.css';

type Answers = {
  name: string;
  selections: Record<string, number | undefined>;
  features: number[];
  comment: string;
};

const emptyAnswers: Answers = {name: '', selections: {}, features: [], comment: ''};

export function MobilityQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(emptyAnswers);
  const [error, setError] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const focusNextHeading = useRef(false);
  const question = questions[step];

  useEffect(() => {
    if (focusNextHeading.current) {
      heading.current?.focus();
      focusNextHeading.current = false;
    }
  }, [step]);

  function goTo(nextStep: number) {
    setError('');
    focusNextHeading.current = true;
    setStep(nextStep);
  }

  function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (question.kind === 'multiple' && answers.features.length === 0) {
      setError('Elige al menos una funcionalidad para continuar.');
      return;
    }
    goTo(step + 1);
  }

  function toggleFeature(index: number, selected: boolean) {
    setAnswers(previous => ({
      ...previous,
      features: selected ? [...previous.features, index] : previous.features.filter(item => item !== index),
    }));
    setError('');
  }

  if (!question) {
    const difficulty = answers.selections.difficulty;
    const stress = (answers.selections.stress ?? 0) + 1;
    return (
      <div className={styles.quiz} id="cuestionario">
        <span className={styles.complete}><CheckCircle2 size={19} aria-hidden="true" /> Test completado</span>
        <h2 className={styles.question} ref={heading} tabIndex={-1}>Tu resultado, {answers.name.trim().split(/\s+/)[0]}</h2>
        <p className={styles.quizHint}>Calificaste el estrés de tu traslado con <strong>{stress} de 5</strong>.</p>
        {difficulty !== undefined && <p className={styles.tip}>{difficultyTips[difficulty]}</p>}
        <a className={styles.primary} href="#calcular-ahorro">Calcular mi ahorro <ArrowDown size={18} aria-hidden="true" /></a>
        <div className={styles.quizActions}>
          <button type="button" className={styles.secondary} onClick={() => goTo(questions.length - 1)}>
            <ArrowLeft size={16} aria-hidden="true" /> Anterior
          </button>
          <button type="button" className={styles.secondary} onClick={() => {setAnswers(emptyAnswers); goTo(0);}}>
            <RotateCcw size={16} aria-hidden="true" /> Repetir test
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className={styles.quiz} id="cuestionario" onSubmit={advance}>
      <div className={styles.quizHeader}>
        <span className={styles.topic}>{question.topic}</span>
        <span>Pregunta {step + 1} de {questions.length}</span>
      </div>
      <progress className={styles.progress} value={step + 1} max={questions.length} aria-label="Progreso del test" />
      <h2 id="quiz-question" className={styles.question} ref={heading} tabIndex={-1}>{question.prompt}</h2>

      {question.kind === 'name' && (
        <>
          <input id="quiz-name" className={styles.quizInput} aria-labelledby="quiz-question" aria-describedby="quiz-privacy"
            value={answers.name} maxLength={80} placeholder="Ej. Andrea López" required pattern={'.*\\S.*'}
            onChange={event => setAnswers({...answers, name: event.target.value})} />
          <p id="quiz-privacy" className={styles.quizHint}>Tus respuestas se usan para mostrar tu resultado en esta página.</p>
        </>
      )}

      {question.kind === 'comment' && (
        <>
          <p id="quiz-optional" className={styles.quizHint}>Respuesta opcional.</p>
          <textarea className={styles.quizInput} aria-labelledby="quiz-question" aria-describedby="quiz-optional"
            value={answers.comment} rows={4} maxLength={600} placeholder="Escribe tu respuesta"
            onChange={event => setAnswers({...answers, comment: event.target.value})} />
        </>
      )}

      {'options' in question && (
        <fieldset
          key={question.id}
          className={styles.fieldset}
          aria-labelledby="quiz-question"
          aria-describedby={question.kind === 'multiple' ? 'quiz-multiple-hint' : question.kind === 'scale' ? 'quiz-scale-hint' : undefined}
        >
          {question.kind === 'multiple' && <p id="quiz-multiple-hint" className={styles.quizHint}>Puedes elegir varias opciones.</p>}
          {question.kind === 'scale' && <p id="quiz-scale-hint" className={styles.quizHint}>1 = Nada estresante · 5 = Muy estresante</p>}
          <div className={question.kind === 'scale' ? styles.scale : styles.options}>
            {question.options.map((option, index) => {
              const multiple = question.kind === 'multiple';
              return (
                <label className={styles.option} key={option}>
                  <input
                    type={multiple ? 'checkbox' : 'radio'}
                    name={question.id}
                    value={index}
                    checked={multiple ? answers.features.includes(index) : answers.selections[question.id] === index}
                    required={!multiple}
                    onChange={event => {
                      if (multiple) {
                        toggleFeature(index, event.target.checked);
                      } else {
                        setAnswers(previous => ({...previous, selections: {...previous.selections, [question.id]: index}}));
                      }
                    }}
                  />
                  <span>{option}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      {error && <p className={styles.quizError} role="alert">{error}</p>}
      <div className={styles.quizActions}>
        {step > 0 && <button type="button" className={styles.secondary} onClick={() => goTo(step - 1)}><ArrowLeft size={16} aria-hidden="true" /> Anterior</button>}
        <button type="submit" className={styles.primary}>
          {step === questions.length - 1 ? 'Ver mi resultado' : 'Continuar'} <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
