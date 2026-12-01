export const logBinaryPress = (button, lights, nextBinaryLights) => {
  console.log('🕹️ press', button.binary);
  console.log('     on', lights.binary);
  console.log('      →', nextBinaryLights);
};
