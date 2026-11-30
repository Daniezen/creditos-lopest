import { cnShellRecipes } from "@/design-system/recipes/casa-negocio";

export interface ModuleUser {
  nombre: string;
  /** Login photo, when the profile has one. */
  image: string | null;
  /** Role.name values, for presentation only. */
  roleNames: string[];
}

/**
 * Account identity: the login photo or the initial, ringed in violet. Its
 * name is read as «Nombre, Rol». `decorative` drops that name when the
 * surrounding control already says who it is (the rail's account button).
 */
export function UserAvatar({
  user,
  size = "regular",
  decorative = false,
}: {
  user: ModuleUser;
  size?: "regular" | "small";
  decorative?: boolean;
}) {
  const label = [user.nombre || "Usuario", user.roleNames[0]]
    .filter(Boolean)
    .join(", ");
  const initial = (user.nombre.trim()[0] ?? "?").toUpperCase();
  const nombre = decorative
    ? { "aria-hidden": true as const }
    : { role: "img", "aria-label": label };
  return (
    <span
      {...nombre}
      className={
        size === "small" ? cnShellRecipes.avatarSm : cnShellRecipes.avatar
      }
    >
      {user.image ? (
        // A plain <img>: login photos are small local files and next/image would need remote config.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={user.image} alt="" className={cnShellRecipes.avatarImage} />
      ) : (
        <span aria-hidden="true">{initial}</span>
      )}
    </span>
  );
}
