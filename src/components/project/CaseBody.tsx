import { MDXRemote } from 'next-mdx-remote/rsc';
import { mdxComponents } from '@/components/mdx';
import { splitSections } from '@/lib/sections';

/**
 * Cuerpo del caso (maqueta oscura): una columna de lectura centrada de 68ch. Cada sección `##`
 * del MDX aparece al llegar a la pantalla.
 */
export function CaseBody({ content }: { content: string }) {
  return (
    <article className="case-prose mt-16 md:mt-24">
      {splitSections(content).map(({ title, body }) => (
        <section key={title} data-sr="up">
          <h2>{title}</h2>
          <MDXRemote
            source={body}
            components={mdxComponents}
            // Sin expresiones de JavaScript en el MDX (next-mdx-remote 6 las bloquea por defecto; se deja explícito).
            options={{ blockJS: true, blockDangerousJS: true }}
          />
        </section>
      ))}
    </article>
  );
}
