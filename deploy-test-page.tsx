export default function DeployTestPage() {
  return (
    <main style={{ padding: 40, fontFamily: "monospace" }}>
      <h1>Deploy OK ✅</h1>
      <p>Built at: {new Date().toISOString()}</p>
    </main>
  );
}
