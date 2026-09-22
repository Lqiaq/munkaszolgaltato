import { notFound } from "next/navigation";

/**
 * Minden ismeretlen cím ide fut be.
 *
 * Azért kell, mert a `[lang]` a gyökér: enélkül egy nem létező útvonal nem a
 * saját, nyelvhelyes `not-found` oldalunkat kapná, hanem a Next alapértelmezett,
 * angol hibaoldalát.
 */
export default function Ismeretlen() {
  notFound();
}
