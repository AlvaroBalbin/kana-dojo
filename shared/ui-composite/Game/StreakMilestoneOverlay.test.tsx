import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import StreakMilestoneOverlay from './StreakMilestoneOverlay';

vi.mock('@/features/Preferences', () => ({
  useThemePreferences: () => ({ isGlassMode: true }),
}));

vi.mock('canvas-confetti', () => ({
  default: vi.fn(),
}));

vi.mock('@/shared/ui-composite/layout/BottomBar', () => ({
  default: () => null,
}));

vi.mock('@/shared/hooks/generic/useAudio', () => ({
  useClick: () => ({ playClick: vi.fn() }),
}));

describe('StreakMilestoneOverlay keyboard shortcuts', () => {
  it('skips the overlay on Enter instead of letting it reach the next question', () => {
    const onDismiss = vi.fn();
    render(<StreakMilestoneOverlay milestone={10} onDismiss={onDismiss} />);

    expect(screen.getByRole('dialog')).toBeTruthy();

    fireEvent.keyDown(window, { key: 'Enter' });

    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});
