/** Linhas de um desenho; as de 8 letras são completadas com o próprio reflexo. */
export function parseSprite(sprite: string) {
  return sprite.trim().split(/\s+/).map(row =>
    row.length === 8 ? row + [...row].reverse().join("") : row
  );
}

/** Um caminho SVG por cor, juntando os pixels vizinhos de cada linha. */
export function getSpritePaths(rows: string[]) {
  const paths: Record<string, string> = {};
  rows.forEach((row, y) => {
    for (const { 0: run, index } of row.matchAll(/([^.])\1*/g)) {
      paths[run[0]] = `${paths[run[0]] ?? ""}M${index} ${y}h${run.length}v1h-${run.length}z`;
    }
  });
  return paths;
}
