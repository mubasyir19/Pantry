export function getInstructions(instructions: string) {
  return instructions
    .split(/\r?\n/) // handle \r\n dan \n
    .map((step) => step.trim())
    .filter((step) => step.length > 0);
}
