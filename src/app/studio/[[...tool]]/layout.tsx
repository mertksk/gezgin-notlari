export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="studio-wrapper" style={{ margin: 0 }}>
      {children}
    </div>
  );
}
