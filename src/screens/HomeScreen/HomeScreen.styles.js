import { StyleSheet } from 'react-native'
import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

export const getStyles = colors =>
  StyleSheet.create({
    screen: {
      flexGrow: 1,
      backgroundColor: colors.primary,
      padding: moderateScale(20),
      gap: verticalScale(16),
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: scale(12),
    },
    logo: {
      width: scale(56),
      height: verticalScale(40),
    },
    headerTitle: {
      fontSize: moderateScale(22),
      fontWeight: '700',
      color: colors.white,
    },
    headerSubtitle: {
      fontSize: moderateScale(13),
      color: colors.white,
      opacity: 0.9,
      marginTop: verticalScale(2),
    },
    card: {
      backgroundColor: colors.surface,
      padding: moderateScale(16),
      borderRadius: moderateScale(16),
      gap: verticalScale(12),
      shadowColor: '#0f172a',
      shadowOpacity: 0.12,
      shadowRadius: moderateScale(12),
      shadowOffset: { width: 0, height: verticalScale(4) },
      elevation: 2,
    },
    cardTitle: {
      fontSize: moderateScale(18),
      fontWeight: '600',
      color: colors.text,
    },
    helperText: {
      fontSize: moderateScale(12),
      color: colors.muted,
    },
    locationValue: {
      fontSize: moderateScale(14),
      fontWeight: '600',
      color: colors.text,
    },
    locationStatus: {
      fontSize: moderateScale(12),
      color: colors.muted,
    },
    label: {
      fontSize: moderateScale(12),
      fontWeight: '700',
      color: colors.muted,
      textTransform: 'uppercase',
    },
    input: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: moderateScale(10),
      padding: moderateScale(12),
      fontSize: moderateScale(14),
      color: colors.text,
      backgroundColor: colors.white,
    },
    row: {
      flexDirection: 'row',
      gap: scale(12),
    },
    flexItem: {
      flex: 1,
    },
    primaryButton: {
      backgroundColor: colors.primary,
      paddingVertical: verticalScale(12),
      borderRadius: moderateScale(12),
      alignItems: 'center',
    },
    primaryButtonText: {
      color: colors.white,
      fontWeight: '700',
      fontSize: moderateScale(15),
    },
    outlineButton: {
      borderWidth: 1,
      borderColor: colors.primary,
      borderRadius: moderateScale(10),
      paddingHorizontal: scale(14),
      paddingVertical: verticalScale(8),
    },
    outlineButtonText: {
      color: colors.primary,
      fontWeight: '700',
    },
    listItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: verticalScale(10),
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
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
  })
