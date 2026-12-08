import { permanentRedirect } from 'next/navigation';

export default function CookiePage() {
  permanentRedirect('/privacy#cookie');
}
