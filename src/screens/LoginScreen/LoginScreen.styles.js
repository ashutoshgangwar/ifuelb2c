import { StyleSheet } from 'react-native'
import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

export const styles = StyleSheet.create({
	screen: {
		flex: 1,
		justifyContent: 'center',
		padding: moderateScale(20),
	},
	logoWrap: {
		alignItems: 'center',
		marginBottom: verticalScale(20),
	},
	logo: {
		width: scale(140),
		height: verticalScale(80),
	},
	brand: {
		fontSize: moderateScale(24),
		fontWeight: '700',
		marginTop: verticalScale(12),
	},
	card: {
		padding: moderateScale(20),
		borderRadius: moderateScale(18),
		gap: verticalScale(16),
		shadowColor: '#0f172a',
		shadowOpacity: 0.12,
		shadowRadius: moderateScale(12),
		shadowOffset: { width: 0, height: verticalScale(4) },
		elevation: 3,
	},
	title: {
		fontSize: moderateScale(24),
		fontWeight: '700',
	},
	subtitle: {
		fontSize: moderateScale(14),
	},
	label: {
		fontSize: moderateScale(12),
		fontWeight: '700',
		textTransform: 'uppercase',
	},
	input: {
		borderWidth: 1,
		borderRadius: moderateScale(10),
		padding: moderateScale(12),
		fontSize: moderateScale(14),
	},
	primaryButton: {
		paddingVertical: verticalScale(12),
		borderRadius: moderateScale(12),
		alignItems: 'center',
	},
	primaryButtonText: {
		fontWeight: '700',
		fontSize: moderateScale(15),
	},
	linkButton: {
		alignItems: 'center',
	},
	linkText: {
		fontWeight: '600',
	},
})
