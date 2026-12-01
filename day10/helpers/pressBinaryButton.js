export const pressBinaryButton = (lights, button) => {
  const nextLights = (parseInt(lights.binary, 2) ^ parseInt(button.binary, 2))
    .toString(2)
    .padStart(lights.binary.length, '0');

  return nextLights;
};
