// Backend base URL, set NEXT_PUBLIC_LARAVEL_URL in .env.local (see .env.example)
export const localBaseUrl = (process.env.NEXT_PUBLIC_LARAVEL_URL || 'http://127.0.0.1:8000').replace(/\/$/, '')
export const apiUrl = `${localBaseUrl}/api`

// Token saved by the admin login page (app/admin/login/page.tsx)
export const adminToken = (): string => {
    if (typeof window === 'undefined') return '';
    return localStorage.getItem('adminToken') || '';
}


// Safe image URL helper
export const getImageUrl = (imagePath: string): string => {
  if (!imagePath) return '';  
  if (imagePath.startsWith('http')) return imagePath;
  if (imagePath.startsWith('/storage/')) return `${localBaseUrl}${imagePath}`;
  return `${localBaseUrl}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`;
};

// Safe placeholder image for SSR
export const getPlaceholderImage = (width: number = 48, height: number = 48, text: string = 'No Image'): string => {
  // Use SVG data URL that works on both server and client
  return `data:image/svg+xml;base64,${Buffer.from(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#f3f4f6"/>
      <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="10" 
            text-anchor="middle" dy=".3em" fill="#9ca3af">${text}</text>
    </svg>
  `).toString('base64')}`;
};