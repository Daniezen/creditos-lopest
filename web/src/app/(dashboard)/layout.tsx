import { AppShell } from "@/components/app-shell/app-shell";
import { requireUser } from "@/server/auth/guards";
import { resolveLoginProfileImage } from "@/server/auth/login-profile-image";
import { getPlatformVersion } from "@/server/versiones/versiones.service";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

/**
 * Authenticated dashboard boundary.
 *
 * Entity-level authorization remains in server queries, guards and actions.
 * The frame is the app's one shell (`AppShell`, dark rail, no topbar), the
 * same Casa y Negocio uses, so the navigation cannot drift between them.
 */
export default async function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const [user, version] = await Promise.all([
    requireUser(),
    getPlatformVersion(),
  ]);

  return (
    <AppShell
      variant="app"
      version={version}
      user={{
        nombre: user.nombre,
        roleNames: user.roleNames,
        image: resolveLoginProfileImage(user.email, user.image),
      }}
    >
      {children}
    </AppShell>
  );
}
