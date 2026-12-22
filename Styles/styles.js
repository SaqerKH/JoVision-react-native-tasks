import { StyleSheet } from 'react-native';

export const colors = {
  background: '#1F1E2E',
  card: '#2A2940',
  primary: '#6C63FF',
  white: '#fff',
  muted: '#ffffff99',
  inputBorder: '#6C63FF55',
  inputBackground: '#ffffff0f',
  overlay: 'rgba(0, 0, 0, 0.6)',
};

export const ITEM_WIDTH = 150;
export const SPACING = 16;

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 10
  },
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  heading: {
    color: colors.white,
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  bodyText: {
    color: colors.white,
    fontSize: 18,
    marginTop: 12,
  },
  mutedText: {
    color: colors.muted,
    fontSize: 16,
    marginTop: 12,
  },
  linkText: {
    color: colors.muted,
    fontSize: 16,
    margin: 20,
  },

  button: {
    margin: 20,
    paddingVertical: 15,
    paddingHorizontal: 35,
    backgroundColor: colors.primary,
    borderRadius: 50,
    boxShadow: `0 0 20px ${colors.primary}`,
  },
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
  },

  card: {
    marginTop: 16,
    padding: 24,
    width: 300,
    borderRadius: 16,
    backgroundColor: colors.card,
    alignItems: 'center',
    boxShadow: `0 0 30px ${colors.primary}66`,
  },
  cardTitle: {
    color: colors.primary,
    fontSize: 22,
    fontWeight: 'bold',
  },
  cardSubtitle: {
    color: colors.white,
    fontSize: 16,
    marginTop: 8,
    textAlign: 'center',
  },

  input: {
    marginTop: 16,
    width: 300,
    maxWidth: '100%',
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.inputBorder,
    backgroundColor: colors.inputBackground,
    color: colors.white,
    fontSize: 16,
  },

  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.overlay,
  },

  imageLarge: {
    width: 300,
    height: 200,
    borderRadius: 16,
  },
  listImage: {
    width: ITEM_WIDTH,
    height: 220,
  },
  separator: {
    width: SPACING,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.95 }],
  },
    deleteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
    duplicateButton: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
   video: {
      width: '100%',
      aspectRatio: 16 / 9,
      backgroundColor: '#000',
      marginBottom: 20
    },
   posterImage: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
      },
      videoBox: {
        width: '100%',
        aspectRatio: 16 / 9,
        backgroundColor: '#000',
        marginBottom: 20,
        },
      videoFill: {
        width: '100%',
        height: '100%',
        },
      tapZone: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        },
      playIndicator: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: 'rgba(0, 0, 0, 0.55)',
        justifyContent: 'center',
        alignItems: 'center',
        },
      playIndicatorIcon: {
        color: '#fff',
        fontSize: 28,
        fontWeight: 'bold',
      },
      clockTime: {
        color: colors.white,
        fontSize: 40,
        fontWeight: 'bold',
      },
  inputLabel: {
    color: colors.muted,
    fontSize: 14,
    marginTop: 14,
    alignSelf: 'flex-start',
  },
  inputTight: {
    marginTop: 6,
  },
  statusText: {
    color: colors.muted,
    fontSize: 14,
    marginTop: 12,
    textAlign: 'center',
  },
  page: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 40,
  },
  listRow: {
    color: colors.white,
    fontSize: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ffffff1a',
  },
  rowNumber: {
    color: colors.muted,
    fontVariant: ['tabular-nums'],
  },
  centeredScrollContent: {
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 40,
  },
  cardSpaced: {
    marginBottom: 16,
  },
  tabIconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabIconText: {
    fontSize: 13,
    fontWeight: 'bold',
  },
});
