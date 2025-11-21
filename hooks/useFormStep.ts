'use client';
import { handleBack } from '@/util';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

export const useFormStep = (maxStep: number, validate: boolean[], initialStep: number = 1) => {
  const [step, setStep] = useState(initialStep);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const currentStep = searchParams.get('step');
    if (!currentStep) {
      const newSearchParams = new URLSearchParams(searchParams.toString());
      newSearchParams.set('step', initialStep.toString());
      router.replace(`${pathname}?${newSearchParams.toString()}`);
    } else {
      setStep(Number(currentStep));
    }
  }, [searchParams, initialStep, pathname, router]);

  const canNext = useMemo(() => {
    if (step === maxStep) {
      return false;
    }
    if (!validate[step - 1]) {
      return false;
    }
    return true;
  }, [validate, maxStep, step]);

  const canPrev = useMemo(() => {
    if (step === 1) {
      return false;
    }
    return true;
  }, [step]);

  const toNext = () => {
    if (!canNext) return;

    const newStep = step + 1;
    const newSearchParams = new URLSearchParams(searchParams.toString());
    newSearchParams.set('step', newStep.toString());

    router.push(`${pathname}?${newSearchParams.toString()}`);
    setStep(newStep);
  };

  const toPrev = handleBack;

  const toFirst = () => {
    const newSearchParams = new URLSearchParams(searchParams.toString());
    newSearchParams.set('step', '1');

    router.replace(`${pathname}?${newSearchParams.toString()}`);
  };

  return {
    canNext,
    canPrev,
    step,
    toNext,
    toPrev,
    toFirst,
    setStep,
  };
};
