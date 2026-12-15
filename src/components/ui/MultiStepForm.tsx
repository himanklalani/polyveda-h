'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { CheckCircle2 } from 'lucide-react';
import styles from './MultiStepForm.module.css';

type StepAnswers = {
  industry: string;
  customIndustry: string;
  primaryChallenge: string;
  customPrimaryChallenge: string;
  solutionType: string;
  estimatedVolume: string;
  projectDetails: string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
};

interface MultiStepFormProps {
  source: 'ContactPage' | 'FloatingWidget';
  theme?: 'light' | 'dark';
  onSuccess?: () => void;
  initialProduct?: string;
  initialIntent?: string;
}

const PRODUCT_SOLUTION_MAP: Record<string, { solutionType: string; note: string }> = {
  'pp-corrugated-boxes': {
    solutionType: 'Boxes & Bins',
    note: 'Interested in reusable PP Corrugated Boxes.',
  },
  'pp-trunks-crates': {
    solutionType: 'Boxes & Bins',
    note: 'Interested in heavy-duty collapsible PP Trunks & Crates.',
  },
  'custom-pp-trays': {
    solutionType: 'Custom Trays',
    note: 'Interested in CNC-cut Custom PP Trays.',
  },
  'floor-protection-sheets': {
    solutionType: 'Floor Protection Sheets',
    note: 'Interested in corrugated PP Floor Protection Sheets.',
  },
  'signage-retail-displays': {
    solutionType: 'Display & Retail',
    note: 'Interested in printed PP Signage & Retail Displays.',
  },
};

export function MultiStepForm({
  source,
  theme = 'light',
  onSuccess,
  initialProduct,
  initialIntent,
}: MultiStepFormProps) {
  const mappedProduct = initialProduct ? PRODUCT_SOLUTION_MAP[initialProduct] : undefined;
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [submitError, setSubmitError] = useState('');
  const advanceLockRef = useRef(false);
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [answers, setAnswers] = useState<StepAnswers>({
    industry: '',
    customIndustry: '',
    primaryChallenge: '',
    customPrimaryChallenge: '',
    solutionType: mappedProduct?.solutionType || '',
    estimatedVolume: initialIntent === 'trial' ? 'Sample/Prototype' : '',
    projectDetails: mappedProduct?.note || '',
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
  });

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
    };
  }, []);

  const updateAnswer = (key: keyof StepAnswers, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    advanceLockRef.current = false;
    setStep((prev) => Math.min(6, prev + 1));
  };

  const handleBack = () => {
    advanceLockRef.current = false;
    if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleOptionSelect = (key: keyof StepAnswers, value: string) => {
    updateAnswer(key, value);
    if (value !== 'Other') {
      if (advanceLockRef.current) return;
      advanceLockRef.current = true;
      advanceTimerRef.current = setTimeout(() => {
        setStep((prev) => Math.min(6, prev + 1));
        advanceLockRef.current = false;
      }, 240);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setSubmitError('');

    const finalIndustry =
      answers.industry === 'Other' ? answers.customIndustry : answers.industry;
    const finalChallenge =
      answers.primaryChallenge === 'Other'
        ? answers.customPrimaryChallenge
        : answers.primaryChallenge;

    const data = {
      fullName: answers.fullName,
      companyName: answers.companyName,
      email: answers.email,
      phone: answers.phone,
      industry: finalIndustry,
      primaryChallenge: finalChallenge,
      solutionType: answers.solutionType,
      estimatedVolume: answers.estimatedVolume,
      projectDetails: answers.projectDetails || 'No additional details provided.',
      source,
    };

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus('success');
      } else {
        const errorData = await res.json();
        setSubmitError(errorData.error || 'Failed to submit. Please try again.');
        setStatus('idle');
      }
    } catch {
      setSubmitError('Network error. Please check your connection.');
      setStatus('idle');
    }
  };

  const stepVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  const themeClass = theme === 'dark' ? styles.themeDark : '';

  return (
    <div className={`${styles.multiStepContainer} ${themeClass}`}>
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className={styles.successState}
          >
            {theme === 'dark' && (
              <CheckCircle2
                size={48}
                color="var(--color-accent)"
                style={{ marginBottom: '8px' }}
              />
            )}
            <h2>Request Received</h2>
            <p>
              Thank you. Our team is reviewing your details and will reply within one business day.
            </p>
            {onSuccess ? (
              <Button
                onClick={onSuccess}
                variant={theme === 'dark' ? 'outline' : 'primary'}
                style={{ marginTop: '16px' }}
              >
                Close Window
              </Button>
            ) : (
              <Button
                onClick={() => {
                  setStatus('idle');
                  setStep(1);
                }}
                variant="outline"
                style={{ marginTop: '16px' }}
              >
                Submit Another Request
              </Button>
            )}
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            onSubmit={handleSubmit}
            className={styles.form}
          >
            <div className={styles.progressHeader}>
              <span className={styles.stepIndicator}>Step {step} of 6</span>
              {step > 1 && (
                <button type="button" onClick={handleBack} className={styles.backButton}>
                  &larr; Back
                </button>
              )}
            </div>

            <div className={styles.stepContainer}>
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    variants={stepVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                    className={styles.stepContent}
                  >
                    <h2 className={styles.stepHeading}>What industry are you operating in?</h2>
                    <div className={styles.optionsGrid}>
                      {[
                        'Automotive',
                        'E-Commerce',
                        'Logistics',
                        'Healthcare',
                        'Heavy Industries',
                        'Electronics',
                        'Other',
                      ].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`${styles.optionTile} ${answers.industry === opt ? styles.activeTile : ''}`}
                          onClick={() => handleOptionSelect('industry', opt)}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {answers.industry === 'Other' && (
                      <div className={styles.customInputWrapper}>
                        <Input
                          name="customIndustry"
                          label="Please specify your industry"
                          value={answers.customIndustry}
                          onChange={(e) => updateAnswer('customIndustry', e.target.value)}
                          theme={theme}
                          required
                        />
                        <Button
                          type="button"
                          onClick={handleNext}
                          disabled={!answers.customIndustry}
                        >
                          Continue
                        </Button>
                      </div>
                    )}
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    variants={stepVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                    className={styles.stepContent}
                  >
                    <h2 className={styles.stepHeading}>
                      What is your main packaging problem right now?
                    </h2>
                    <div className={styles.optionsGrid}>
                      {[
                        'Water or moisture damage',
                        'High repeat box spend',
                        'Cartons crushing in stacks',
                        'Wasted return truck space',
                        'Need static-safe trays',
                        'Other',
                      ].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`${styles.optionTile} ${answers.primaryChallenge === opt ? styles.activeTile : ''}`}
                          onClick={() => handleOptionSelect('primaryChallenge', opt)}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {answers.primaryChallenge === 'Other' && (
                      <div className={styles.customInputWrapper}>
                        <Input
                          name="customPrimaryChallenge"
                          label="Please describe your challenge"
                          value={answers.customPrimaryChallenge}
                          onChange={(e) => updateAnswer('customPrimaryChallenge', e.target.value)}
                          theme={theme}
                          required
                        />
                        <Button
                          type="button"
                          onClick={handleNext}
                          disabled={!answers.customPrimaryChallenge}
                        >
                          Continue
                        </Button>
                      </div>
                    )}
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    variants={stepVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                    className={styles.stepContent}
                  >
                    <h2 className={styles.stepHeading}>Which type of product are you looking for?</h2>
                    <div className={styles.optionsGrid}>
                      {[
                        'Boxes & Bins',
                        'Custom Trays',
                        'Floor Protection Sheets',
                        'Display & Retail',
                        'Not Sure Yet',
                      ].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`${styles.optionTile} ${answers.solutionType === opt ? styles.activeTile : ''}`}
                          onClick={() => handleOptionSelect('solutionType', opt)}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="step4"
                    variants={stepVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                    className={styles.stepContent}
                  >
                    <h2 className={styles.stepHeading}>What quantity do you expect to order?</h2>
                    <div className={styles.optionsGrid}>
                      {[
                        'Sample/Prototype',
                        'Low Volume (< 1000)',
                        'Medium Volume (1000 - 5000)',
                        'High Volume (5000+)',
                      ].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`${styles.optionTile} ${answers.estimatedVolume === opt ? styles.activeTile : ''}`}
                          onClick={() => handleOptionSelect('estimatedVolume', opt)}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 5 && (
                  <motion.div
                    key="step5"
                    variants={stepVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                    className={styles.stepContent}
                  >
                    <h2 className={styles.stepHeading}>
                      Any box sizes, weights, or notes to include?
                    </h2>
                    <div className={styles.formGroup}>
                      <textarea
                        name="projectDetails"
                        className={styles.textarea}
                        rows={5}
                        placeholder="Share part weights, dimensions, or current carton issues"
                        value={answers.projectDetails}
                        onChange={(e) => updateAnswer('projectDetails', e.target.value)}
                      />
                    </div>
                    <Button type="button" onClick={handleNext} className={styles.nextBtn}>
                      Continue
                    </Button>
                  </motion.div>
                )}

                {step === 6 && (
                  <motion.div
                    key="step6"
                    variants={stepVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                    className={styles.stepContent}
                  >
                    <h2 className={styles.stepHeading}>Where should we send your custom quote?</h2>
                    <div className={styles.formRow}>
                      <Input
                        name="fullName"
                        label="Full Name"
                        value={answers.fullName}
                        onChange={(e) => updateAnswer('fullName', e.target.value)}
                        theme={theme}
                        required
                      />
                      <Input
                        name="companyName"
                        label="Company Name"
                        value={answers.companyName}
                        onChange={(e) => updateAnswer('companyName', e.target.value)}
                        theme={theme}
                        required
                      />
                    </div>
                    <div className={styles.formRow}>
                      <Input
                        name="email"
                        type="email"
                        label="Work Email"
                        value={answers.email}
                        onChange={(e) => updateAnswer('email', e.target.value)}
                        theme={theme}
                        required
                      />
                      <Input
                        name="phone"
                        type="tel"
                        label="Phone Number"
                        value={answers.phone}
                        onChange={(e) => updateAnswer('phone', e.target.value)}
                        theme={theme}
                        required
                      />
                    </div>
                    {submitError && (
                      <div role="alert" className={styles.formError}>
                        {submitError}
                      </div>
                    )}
                    <Button
                      type="submit"
                      disabled={status === 'submitting'}
                      className={styles.submitBtn}
                    >
                      {status === 'submitting' ? 'Submitting' : 'Request Quote'}
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
