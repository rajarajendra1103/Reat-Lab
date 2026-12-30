import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { ProgressProvider } from '@/context/ProgressContext';
import { SearchProvider } from '@/context/SearchContext';
import { AppRoutes } from '@/App';
import { getErrorById } from '@/data/errors';
import { ErrorLabWorkbench } from '@/errors/ErrorLabWorkbench';
import { getSimulationById } from '@/data/simulations';
import { StatePlaygroundSim } from '@/simulations/FoundationsSims';

function renderWithProviders(initialEntry = '/') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <ProgressProvider>
        <SearchProvider>
          <AppRoutes />
        </SearchProvider>
      </ProgressProvider>
    </MemoryRouter>
  );
}

describe('React Lab UI & Simulators', () => {
  it('renders Dashboard and navigates to 404 for unknown routes', async () => {
    renderWithProviders('/does-not-exist');
    expect(await screen.findByText(/Page Does Not Exist/i)).toBeInTheDocument();
  });

  it('reproduces, diagnoses, applies fix, and resets an Error Lab scenario safely', async () => {
    const user = userEvent.setup();
    const scenario = getErrorById('too-many-rerenders')!;

    render(
      <MemoryRouter>
        <ProgressProvider>
          <ErrorLabWorkbench scenario={scenario} />
        </ProgressProvider>
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /Reproduce Error Safely/i }));
    expect(screen.getByText(/Broken State Reproduced/i)).toBeInTheDocument();
    expect(screen.getByText(/Simulation stopped safely at 25 synchronous re-renders/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Apply Solution/i }));
    expect(screen.getByText(/Solution Applied/i)).toBeInTheDocument();
    expect(screen.getByText(/CounterPanel mounted cleanly/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^Reset$/i }));
    expect(screen.getByText(/Ready to Reproduce/i)).toBeInTheDocument();
  });

  it('updates state and resets cleanly in State Playground simulator', async () => {
    const user = userEvent.setup();
    const meta = getSimulationById('state-playground')!;

    render(
      <MemoryRouter>
        <ProgressProvider>
          <StatePlaygroundSim meta={meta} />
        </ProgressProvider>
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /Functional Updater \(\+3\)/i }));
    expect(screen.getByText(/React State: 3/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^Reset$/i }));
    expect(screen.getByText(/React State: 0/i)).toBeInTheDocument();
  });

  it('renders playground-first stepped lesson flow (What It Is -> Why It Matters -> How It Works) without Quick Check', async () => {
    const user = userEvent.setup();
    renderWithProviders('/learn/4-state/local-shared-derived-state');

    expect(await screen.findByRole('heading', { name: /Local, Shared & Derived State/i })).toBeInTheDocument();
    // Playground is immediately visible
    expect(screen.getByText(/Interactive Playground: State Playground/i)).toBeInTheDocument();

    // Quick Check is removed from lessons
    expect(screen.queryByText(/Quick Check/i)).not.toBeInTheDocument();

    // Step 1: What It Is
    expect(screen.getByRole('heading', { name: /What It Is \(In Simple Words\)/i })).toBeInTheDocument();

    // Click Next -> Why It Matters
    await user.click(screen.getByRole('button', { name: /Next: Why It Matters/i }));
    expect(await screen.findByRole('heading', { name: /^Why It Matters$/i })).toBeInTheDocument();

    // Click Next -> How It Works Behind the Scenes
    await user.click(screen.getByRole('button', { name: /Next: How It Works Behind the Scenes/i }));
    expect(await screen.findByRole('heading', { name: /How It Works Behind the Scenes/i })).toBeInTheDocument();

    // Mistakes & Debugging sections present
    expect(screen.getByRole('heading', { name: /Common Beginner Mistakes & Errors/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /How to Debug, Fix & Prompt AI Tools/i })).toBeInTheDocument();

    const completeBtn = screen.getByRole('button', { name: /Mark Lesson Complete/i });
    await user.click(completeBtn);
    expect(screen.getByRole('button', { name: /^Completed$/i })).toBeInTheDocument();
  });
});
