import type { ImageMetadata } from 'astro';
import munch from '../assets/art/munch-workers.jpg';
import kollwitz from '../assets/art/kollwitz-weavers.jpg';
import marc from '../assets/art/marc-fighting-forms.jpg';
import crane from '../assets/art/crane-may-day.jpg';
import morris from '../assets/art/morris-strawberry-thief.jpg';

export interface Artwork {
  src: ImageMetadata;
  artist: string;
  work: string;
  /** What was done to the artist, or why they are on our walls. Fact-check before changing. */
  note: string;
  alt: string;
}

/** Public-domain works, sourced from Wikimedia Commons. */
export const art = {
  munch: {
    src: munch,
    artist: 'Edvard Munch',
    work: 'Workers on Their Way Home, 1913–14',
    note: 'In 1937 the Nazi state stripped 82 of his works from German museums as “degenerate”.',
    alt: 'Painting of a crowd of workers in caps and overcoats walking straight towards the viewer.'
  },
  kollwitz: {
    src: kollwitz,
    artist: 'Käthe Kollwitz',
    work: 'March of the Weavers, 1893–97',
    note: 'Forced out of the Prussian Academy of Arts in 1933 and barred from exhibiting.',
    alt: 'Etching of a crowd of weavers marching together, tools in hand.'
  },
  marc: {
    src: marc,
    artist: 'Franz Marc',
    work: 'Fighting Forms, 1914',
    note: 'Killed at Verdun in 1916. His paintings were pulled from German museums in 1937.',
    alt: 'Abstract painting of a swirling red form colliding with a dark blue one.'
  },
  crane: {
    src: crane,
    artist: 'Walter Crane',
    work: 'A Garland for May Day, 1895',
    note: 'Socialist illustrator. Dedicated, on the print itself, to the workers.',
    alt: 'Decorative print of a figure wreathed in a garland of ribbons carrying socialist slogans.'
  },
  morris: {
    src: morris,
    artist: 'William Morris',
    work: 'Strawberry Thief, 1883',
    note: 'Designer, poet and revolutionary socialist. Co-founded the Socialist League in 1884.',
    alt: 'Printed textile of thrushes among strawberries and flowers on a deep blue ground.'
  }
} satisfies Record<string, Artwork>;
