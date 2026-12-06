// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { GradientBackground } from './GradientBackground';

describe('GradientBackground', () => {
  it('renders without crashing', () => {
    const { container } = render(<GradientBackground />);
    expect(container.firstChild).not.toBeNull();
  });
});
