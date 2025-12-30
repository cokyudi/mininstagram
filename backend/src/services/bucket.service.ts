import { CreateBucketCommand, ListBucketsCommand } from '@aws-sdk/client-s3';
import { s3 } from '../config/s3';

export async function ensureBucket(bucket: string) {
  const buckets = await s3.send(new ListBucketsCommand({}));

  const exists = buckets.Buckets?.some((b) => b.Name === bucket);
  if (!exists) {
    await s3.send(new CreateBucketCommand({ Bucket: bucket }));
    console.log('Bucket created:', bucket);
  }
}