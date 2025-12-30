// src/tests/UploadPage.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import UploadPage from '../pages/UploadPage';
import { MemoryRouter } from 'react-router-dom';

const uploadMock = vi.fn();
vi.mock('../hooks/useImageUpload', () => ({
  useImageUpload: () => ({
    images: [],
    uploadImages: uploadMock,
    progress: 0,
    uploading: false,
    error: null,
  }),
}));

describe('UploadPage', () => {
  it('renders main components', async () => {
    await act(async () => {
      render(
        <MemoryRouter>
          <UploadPage />
        </MemoryRouter>
      );
    });

    expect(screen.getByText(/Mininstagram ー Upload/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Upload \(Max 20 images \/ 50MB each\)/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Choose Images/i)).toBeInTheDocument();
  });

  it('calls uploadImages on file input change', async () => {
    await act(async () => {
      render(
        <MemoryRouter>
          <UploadPage />
        </MemoryRouter>
      );
    });

    const label = screen.getByText(/Choose Images/i).closest('label')!;
    const input = label.querySelector('input[type=file]')!;

    const file = new File(['dummy content'], 'test.png', { type: 'image/png' });

    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file); 
    
    await act(async () => {
      fireEvent.change(input, { target: { files: dataTransfer.files } });
    });

    const files = uploadMock.mock.calls[0][0];
    expect(files.length).toBe(1);
    expect(files[0]).toBeInstanceOf(File);
  });

  it('calls uploadImages on drag & drop', async () => {
    await act(async () => {
      render(
        <MemoryRouter>
          <UploadPage />
        </MemoryRouter>
      );
    });

    const dropzone = screen.getByText(/Drag & Drop images here/i).closest('div')!;

    const file = new File(['hello'], 'test.png', { type: 'image/png' });
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file);

    await act(async () => {
      fireEvent.dragOver(dropzone);
    });
    
    uploadMock.mockClear();
    
    await act(async () => {
      fireEvent.drop(dropzone, {
        dataTransfer: { files: dataTransfer.files },
      });
    });

    const files = uploadMock.mock.calls[0][0];
    expect(files.length).toBe(1);
    expect(files[0]).toBeInstanceOf(File);
  });

});
