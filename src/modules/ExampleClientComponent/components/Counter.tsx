'use client';

import { Button } from '@/common/components/Button';
import {
  decrement,
  increment,
  incrementByAmount,
} from '@/lib/features/counterSlice';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';

export default function ExampleCounter() {
  const counter = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div className="mt-7 flex flex-col items-center gap-4 md:flex-row">
      <h2 aria-live="polite">Counter: {counter}</h2>
      <Button
        color="primary"
        variant="primary"
        size="small"
        text="Increment"
        onClick={() => dispatch(increment())}
      />
      <Button
        color="primary"
        variant="primary"
        size="small"
        text="Decrement"
        onClick={() => dispatch(decrement())}
      />
      <Button
        color="primary"
        variant="primary"
        size="small"
        text="Increment by 5"
        onClick={() => dispatch(incrementByAmount(5))}
      />
    </div>
  );
}
