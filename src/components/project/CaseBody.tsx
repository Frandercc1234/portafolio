import { MDXRemote } from 'next-mdx-remote/rsc';
import { mdxComponents } from '@/components/mdx';
import { splitSections } from '@/lib/sections';

/**
 * Cuerpo del caso. Cada sección `##` del MDX usa el reparto de las secciones del inicio: desde 1024,
 * el título en las columnas 1 a 4 y el contenido en las 5 a 12.
 */
export function CaseBody({ content }: { content: string }) {
  return (
    <article className="mt-16 space-y-16 md:mt-24 md:space-y-24 wide:mt-32 wide:space-y-32">
      {splitSections(content).map(({ title, body }) => (
        <section key={title} className="grid-12 gap-y-6">
          <h2 className="type-title col-span-12 lg:col-span-4">{title}</h2>
          <div className="case-prose col-span-12 lg:col-start-5 lg:col-end-13">
            <MDXRemote
              source={body}
              components={mdxComponents}
              // Sin expresiones de JavaScript en el MDX (next-mdx-remote 6 las bloquea por defecto; se deja explícito).
              options={{ blockJS: true, blockDangerousJS: true }}
            />
          </div>
        </section>
      ))}
    </article>
  );
}
