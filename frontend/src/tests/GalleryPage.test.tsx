import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { MemoryRouter } from "react-router-dom";

import GalleryPage from '../pages/GalleryPage';

const mockGalleryData = [
  {
    presignedUrl: 'http://example.com/a.jpg',
    originalName: 'a.jpg',
  },
  {
    presignedUrl: 'http://example.com/b.jpg',
    originalName: 'b.jpg',
  },
];

beforeEach(() => {
  const mockFetch: typeof globalThis.fetch = vi.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve(mockGalleryData),
    } as Response)
  );

  Object.defineProperty(globalThis, "fetch", {
    value: mockFetch,
    writable: true,
  });
});

describe('GalleryPage Integration Test', () => {
  it('renders title', async () => {
    await act(async () => {
      render(
        <MemoryRouter>
          <GalleryPage />
        </MemoryRouter>
      );
    });
    expect(screen.getByText('Mininstagram ー Gallery')).toBeInTheDocument();
  });

  it('fetches and displays images using real components', async () => {
    await act(async () => {
      render(
        <MemoryRouter>
          <GalleryPage />
        </MemoryRouter>
      );
    });

    const images = await screen.findAllByRole('img');

    expect(images.length).toBe(2);
    expect(images[0]).toHaveAttribute('src', 'http://example.com/a.jpg');
    expect(images[1]).toHaveAttribute('src', 'http://example.com/b.jpg');

    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
  });

  it('opens the modal when clicking an image (real modal component)', async () => {
    await act(async () => {
      render(
        <MemoryRouter>
          <GalleryPage />
        </MemoryRouter>
      );
    });

    const images = await screen.findAllByRole('img');
    
    await act(async () => {
      fireEvent.click(images[0]);
    });

    const modalImg = screen.getByTestId('fullimage-modal');
    expect(modalImg).toBeInTheDocument();
  });

  it('closes modal when pressing close button', async () => {
    await act(async () => {
      render(
        <MemoryRouter>
          <GalleryPage />
        </MemoryRouter>
      );
    });

    const images = await screen.findAllByRole('img');
    await act(async () => {
      fireEvent.click(images[0]);
    });

    const closeBtn = screen.getByTestId('fullimage-modal');
    await act(async() => {
      fireEvent.click(closeBtn);
    })

    expect(screen.queryAllByRole('img', { name: 'a.jpg' })).toHaveLength(1);
  });
});