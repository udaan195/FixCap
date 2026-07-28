import { DefaultTheme } from 'react-native-paper';

export const fixCapTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#FFD428', // आपका FixCap Yellow
    background: '#FFFFFF',
    textPrimary: '#1A1A1A',
  },
};
