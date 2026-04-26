export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Auth pages (login, onboarding) render without the app shell.
  // They provide their own background treatment inline.
  return <>{children}</>;
}
