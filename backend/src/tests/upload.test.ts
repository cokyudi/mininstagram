import { describe, it, expect, vi } from 'vitest';
import { uploadImageService } from '../services/upload.service';
import * as storage from '../services/storage.service';
import { ImageModel, type ImageDocument } from '../models/image.model';
import { Readable } from "stream";

vi.mock('../services/storage.service');
vi.mock('../models/image.model');

describe('uploadImageService', () => {
  it('should upload images and save metadata', async () => {
    const fakeStream = new Readable({
      read() {} // noop
    });

    const fakeFile: Express.Multer.File = {
      fieldname: "images",
      originalname: "test.png",
      encoding: "7bit",
      mimetype: "image/png",
      size: 12345,
      buffer: Buffer.from("fakeimage"),
      destination: "",
      filename: "",
      path: "",
      stream: fakeStream,
    };

    vi.mocked(storage.uploadImage).mockResolvedValue({
      uploadUrl: 'http://presignedUrl/test/123_test.png',
      key: '123_test.png',
      url: 'http://minio/test/123_test.png'
    });

    const fakeDoc: ImageDocument = {
      filename: "123_test.png",
      originalName: "test.png",
      mimeType: "image/png",
      size: 12345,
      url: "http://minio/test/123_test.png",
      uploadedAt: new Date(),
    } as ImageDocument;

    vi.mocked(ImageModel.create).mockResolvedValue(fakeDoc);

    const result = await uploadImageService([fakeFile]);
    expect(result.length).toBe(1);
  });
});