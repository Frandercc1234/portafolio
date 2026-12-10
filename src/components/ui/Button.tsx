import type { ComponentPropsWithoutRef } from 'react';

type Variant = 'primary' | 'secondary';

/** Botón de la maqueta oscura: relleno de ink que sube en hover (clases `.btn` de globals.css). */
export function buttonClass(variant: Variant, extra = '') {
  return `btn ${variant === 'primary' ? 'btn-primary' : ''} ${extra}`.replace(/\s+/g, ' ').trim();
}

type LinkProps = ComponentPropsWithoutRef<'a'> & { variant?: Variant };

export function ButtonLink({ variant = 'primary', className = '', ...props }: LinkProps) {
  return <a className={buttonClass(variant, className)} {...props} />;
}

type ButtonProps = ComponentPropsWithoutRef<'button'> & { variant?: Variant };

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  return <button className={buttonClass(variant, className)} {...props} />;
}
