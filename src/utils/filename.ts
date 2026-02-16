export function filenameToDisplayName(filename: string): string {
  const withoutExtension = filename.replace(/\.[^.]+$/, "");
  const withSpaces = withoutExtension.replace(/[-_]+/g, " ");
  const titleCased = withSpaces
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
  return titleCased.length > 30 ? titleCased.slice(0, 27) + "..." : titleCased;
}

export function deduplicateName(name: string, existingNames: string[]): string {
  if (!existingNames.includes(name)) return name;
  let counter = 2;
  while (existingNames.includes(`${name} ${counter}`)) counter++;
  return `${name} ${counter}`;
}
