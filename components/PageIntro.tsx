export function PageIntro({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <section id="intro" data-card>
      <h1>{titulo}</h1>
      <p>{texto}</p>
    </section>
  );
}
