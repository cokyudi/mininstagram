import '@testing-library/jest-dom';

function createFileList(files: File[]): FileList {
  const fileArray = Array.from(files);

  // Create an object that will behave like FileList
  const fileList: Record<number, File> & {
    length: number;
    item: (index: number) => File | null;
  } = {
    length: fileArray.length,
    item(index: number) {
      return fileArray[index] ?? null;
    }
  };

  // Add numeric indices
  fileArray.forEach((file, i) => {
    fileList[i] = file;
  });

  return fileList as unknown as FileList;
}

const globalObj = globalThis as unknown as Record<string, unknown>;

if (typeof globalObj.DataTransfer === 'undefined') {

  class DataTransfer {
    private _files: File[] = [];
    files: FileList = createFileList([]);
    items = {
      add: (file: File) => {
        this._files.push(file);
        this.files = createFileList(this._files);
      }
    };
  }

  globalObj.DataTransfer = DataTransfer;
  globalObj.createFileList = createFileList;
}