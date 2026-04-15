import { apiClient } from '@/lib/api-client';
import { toAbsoluteMediaUrl } from '@/lib/media-url';

export async function uploadImage(file: File) {
  const formData = new FormData();
  formData.append('image', file);

  const res = await apiClient<{
    data: {
      id: string;
      url: string;
      provider: string;
      publicId?: string;
    };
  }>('/api/upload/image', {
    method: 'POST',
    body: formData,
  });

  return {
    ...res,
    data: {
      ...res.data,
      url: toAbsoluteMediaUrl(res.data.url),
    },
  };
}
