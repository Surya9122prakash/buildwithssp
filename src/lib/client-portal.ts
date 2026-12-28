/** All sign-in and sign-up is off unless CLIENT_PORTAL_ENABLED is "true". Enquiries arrive by email instead. */
export function isClientPortalOpen(): boolean {
  return process.env.CLIENT_PORTAL_ENABLED === "true";
}
