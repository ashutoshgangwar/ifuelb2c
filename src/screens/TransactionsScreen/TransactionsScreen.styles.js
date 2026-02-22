import { StyleSheet } from 'react-native'
import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

export const getStyles = colors =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.primary,
    },
    content: {
      padding: moderateScale(20),
      gap: verticalScale(16),
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: scale(12),
    },
    logo: {
      width: scale(48),
      height: verticalScale(34),
    },
    headerTitle: {
      fontSize: moderateScale(22),
      fontWeight: '700',
      color: colors.white,
    },
    cardRow: {
      backgroundColor: colors.surface,
      padding: moderateScale(16),
      borderRadius: moderateScale(16),
      marginBottom: verticalScale(12),
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      shadowColor: '#0f172a',
      shadowOpacity: 0.12,
      shadowRadius: moderateScale(12),
      shadowOffset: { width: 0, height: verticalScale(4) },
      elevation: 2,
    },
    listTitle: {
      fontSize: moderateScale(15),
      fontWeight: '600',
      color: colors.text,
    },
    listSubtitle: {
      fontSize: moderateScale(13),
      color: colors.muted,
      marginTop: verticalScale(4),
    },
    amount: {
      fontSize: moderateScale(16),
      fontWeight: '700',
      color: colors.text,
    },
    primaryButton: {
      backgroundColor: colors.surface,
      paddingVertical: verticalScale(12),
      borderRadius: moderateScale(12),
      alignItems: 'center',
    },
    primaryButtonText: {
      color: colors.primary,
      fontWeight: '700',
      fontSize: moderateScale(15),
    },
  })
