export const slugify = (text: string): string => {
  if (!text) return "";
  return text
    .toString()
    .normalize('NFD') // Separa o acento da letra
    .replace(/[\u0300-\u036f]/g, '') // Remove os acentos
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-') // Substitui espaços por -
    .replace(/[^\w-]+/g, '') // Remove caracteres não-alfanuméricos (exceto -)
    .replace(/--+/g, '-'); // Remove hifens duplicados
};