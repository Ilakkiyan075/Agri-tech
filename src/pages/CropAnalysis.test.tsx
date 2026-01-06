import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import CropAnalysis from './CropAnalysis';
import { BrowserRouter } from 'react-router-dom';

// Mock Supabase
vi.mock('@/integrations/supabase/client', () => ({
    supabase: {
        functions: {
            invoke: vi.fn()
        }
    }
}));

// Components in tests often require context (Router, etc)
const renderWithRouter = (component: React.ReactNode) => {
    return render(
        <BrowserRouter>
            {component}
        </BrowserRouter>
    );
};

describe('CropAnalysis', () => {
    it('renders upload section initially', () => {
        renderWithRouter(<CropAnalysis />);
        expect(screen.getByText(/Upload Crop Image or Video/i)).toBeInTheDocument();
        expect(screen.getByText(/Analyze Crop/i)).toBeInTheDocument();
    });

    it('disables analyze button when no image selected', () => {
        renderWithRouter(<CropAnalysis />);
        const button = screen.getByRole('button', { name: /Analyze Crop/i });
        expect(button).toBeDisabled();
    });
});
