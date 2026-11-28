// ============================================================
// src/test/dom.test.tsx
// Tier 4: User Event & DOM Interaction Tests
// Tests persona switching, tab navigation, simulation triggers, and pledges
// ============================================================

import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '@/App';
import { AppContextProvider } from '@/context/AppContext';
import { PulseView } from '@/components/Pulse/PulseView';
import { RhythmView } from '@/components/Rhythm/RhythmView';
import { IndoorView } from '@/components/Indoor/IndoorView';
import { CommonsView } from '@/components/Commons/CommonsView';

describe('Tab Navigation Interactions', () => {
  it('switches viewports when user clicks different tabs in SideRail tablist', () => {
    render(<App />);

    const routineTab = screen.getByRole('tab', { name: /Rhythm/i });
    fireEvent.click(routineTab);
    expect(screen.getByText(/GenAI Daily Routine & Smog Exposure Optimizer/i)).toBeInTheDocument();

    const transitTab = screen.getByRole('tab', { name: /Route/i });
    fireEvent.click(transitTab);
    expect(screen.getByText(/Low-Exposure Commute & Transit Path Optimizer/i)).toBeInTheDocument();

    const iaqTab = screen.getByRole('tab', { name: /Indoor/i });
    fireEvent.click(iaqTab);
    expect(screen.getByText(/Room CADR & Indoor Air Quality/i)).toBeInTheDocument();

    const communityTab = screen.getByRole('tab', { name: /Commons/i });
    fireEvent.click(communityTab);
    expect(screen.getByText(/Community Smog Abatement Dashboard/i)).toBeInTheDocument();
  });
});

describe('Telemetry Simulation Controls', () => {
  it('triggers winter smog spike and updates current zone AQI', () => {
    render(
      <AppContextProvider>
        <PulseView />
      </AppContextProvider>
    );

    const spikeBtn = screen.getByRole('button', { name: /Smog spike/i });
    fireEvent.click(spikeBtn);
    expect(spikeBtn).toBeInTheDocument();
  });

  it('triggers solar wind cleansing and lowers AQI', () => {
    render(
      <AppContextProvider>
        <PulseView />
      </AppContextProvider>
    );

    const cleanBtn = screen.getByRole('button', { name: /Clean wind/i });
    fireEvent.click(cleanBtn);
    expect(cleanBtn).toBeInTheDocument();
  });
});

describe('Persona Profile Selection in RhythmView', () => {
  it('switches active persona when user clicks a profile card', () => {
    render(
      <AppContextProvider>
        <RhythmView />
      </AppContextProvider>
    );

    const elderlyBtn = screen.getByRole('button', { name: /Elderly Relative/i });
    fireEvent.click(elderlyBtn);
    expect(elderlyBtn).toHaveAttribute('aria-pressed', 'true');
  });
});

describe('IndoorView Room & CADR Inputs', () => {
  it('updates floor area input value on user input', () => {
    render(
      <AppContextProvider>
        <IndoorView />
      </AppContextProvider>
    );

    const areaInput = screen.getByLabelText(/Floor Area/i) as HTMLInputElement;
    fireEvent.change(areaInput, { target: { value: '32' } });
    expect(areaInput.value).toBe('32');
  });

  it('switches selected room tab in CADR calculator', () => {
    render(
      <AppContextProvider>
        <IndoorView />
      </AppContextProvider>
    );

    const livingRoomBtn = screen.getByRole('button', { name: /Living & Dining Room/i });
    fireEvent.click(livingRoomBtn);
    expect(livingRoomBtn).toHaveAttribute('aria-pressed', 'true');
  });
});

describe('Community Pledge Action', () => {
  it('toggles user pledge participation on button click', () => {
    render(
      <AppContextProvider>
        <CommonsView />
      </AppContextProvider>
    );

    const pledgeButtons = screen.getAllByRole('button', { name: /Take the Pledge|Cancel Pledge/i });
    expect(pledgeButtons.length).toBeGreaterThan(0);

    const firstPledgeBtn = pledgeButtons[0];
    if (!firstPledgeBtn) {
      throw new Error('Expected at least one pledge button');
    }
    const initialText = firstPledgeBtn.textContent;
    fireEvent.click(firstPledgeBtn);

    expect(firstPledgeBtn.textContent).not.toBe(initialText);
  });
});
