export default function Aurora() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden transition-colors duration-300"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div className="absolute inset-0 bg-editorial-grid opacity-75" />
      <div
        className="absolute -top-40 -left-32 w-[560px] h-[560px] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(29,78,216,0.14), transparent 70%)" }}
      />
      <div
        className="absolute top-1/3 -right-40 w-[520px] h-[520px] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(15,118,110,0.12), transparent 70%)" }}
      />
      <div
        className="absolute -bottom-32 left-1/3 w-[480px] h-[480px] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(217,119,6,0.07), transparent 70%)" }}
      />
    </div>
  );
}
