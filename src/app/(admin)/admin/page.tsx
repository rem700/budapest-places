import { AdminLoader } from '@/admin/AdminLoader';

export default function Page() {
  return (
    <main className="wrap">
      <AdminLoader autoDeploy={process.env.AUTO_DEPLOY === 'yes'} />
    </main>
  );
}
