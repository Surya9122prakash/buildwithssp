/**
 * Client sign-up and sign-in are off unless CLIENT_PORTAL_ENABLED is "true".
 * While they are off, only the owner can sign in, at /owner, to read enquiries.
 */
export function isClientPortalOpen(): boolean {
  return process.env.CLIENT_PORTAL_ENABLED === "true";
}

export function mayUseWorkspace(user: { role: string }): boolean {
  return user.role === "owner" || isClientPortalOpen();
}
