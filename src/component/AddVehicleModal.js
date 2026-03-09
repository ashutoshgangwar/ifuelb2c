import React, {useEffect, useMemo, useState} from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import {
  scale,
  verticalScale,
  moderateScale,
} from 'react-native-size-matters';
import {
  vehicleTypes,
  vehicleMakes,
  vehicleModelsByMake,
  vehicleColors,
} from '../data';

const AddVehicleModal = ({visible, onClose, onSave, colors}) => {
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [vehicleType, setVehicleType] = useState('');
  const [vehicleMake, setVehicleMake] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [vehicleColor, setVehicleColor] = useState('');
  const [error, setError] = useState('');
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    if (visible) setError('');
  }, [visible]);

  const styles = useMemo(() => getStyles(colors), [colors]);

  const resetForm = () => {
    setVehicleNumber('');
    setVehicleType('');
    setVehicleMake('');
    setVehicleModel('');
    setVehicleColor('');
    setError('');
    setOpenDropdown(null);
  };

  const handleSave = () => {
    if (!vehicleNumber.trim()) {
      setError('Vehicle number is required.');
      return;
    }

    onSave?.({
      vehicleNumber: vehicleNumber.trim(),
      vehicleType,
      vehicleMake,
      vehicleModel,
      vehicleColor,
    });

    resetForm();
  };

  const handleClose = () => {
    resetForm();
    onClose?.();
  };

  const modelOptions = vehicleMake
    ? vehicleModelsByMake[vehicleMake] || []
    : [];

  const renderDropdown = ({
    id,
    label,
    value,
    placeholder,
    options,
    disabled,
    onSelect,
  }) => (
    <View
      style={
        openDropdown === id
          ? [styles.dropdownContainer, styles.dropdownContainerActive]
          : styles.dropdownContainer
      }>
      <Text style={styles.label}>{label}</Text>

      <TouchableOpacity
        style={[
          styles.dropdownInput,
          disabled && styles.dropdownInputDisabled,
        ]}
        activeOpacity={0.8}
        disabled={disabled}
        onPress={() =>
          setOpenDropdown(prev => (prev === id ? null : id))
        }>
        <Text style={value ? styles.dropdownValue : styles.placeholder}>
          {value || placeholder}
        </Text>
        <Text style={styles.dropdownChevron}>
          {openDropdown === id ? '▲' : '▼'}
        </Text>
      </TouchableOpacity>

    {openDropdown === id && (
      <View style={styles.dropdownMenu}>
        <ScrollView
          style={styles.dropdownScroll}
          contentContainerStyle={styles.dropdownContent}
          nestedScrollEnabled
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator>
          {options.map(option => {
            const val = option.value || option;
            const labelVal = option.label || option;

            return (
              <TouchableOpacity
                key={val}
                style={styles.dropdownItem}
                activeOpacity={0.7}
                onPress={() => {
                  onSelect(val);
                  setOpenDropdown(null);
                }}>
                <Text style={styles.dropdownItemText}>{labelVal}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    )}
    </View>
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          {/* Header */}
          <View style={styles.headerRow}>
            <Text style={styles.title}>Add Vehicle</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={handleClose}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>

          {/* Form */}
          <ScrollView
            style={styles.formScroll}
            contentContainerStyle={styles.formContent}
            keyboardShouldPersistTaps="handled"
            nestedScrollEnabled
            showsVerticalScrollIndicator={false}
            onScrollBeginDrag={() => setOpenDropdown(null)}
          >
            <Text style={styles.label}>Vehicle Number</Text>
            <TextInput
              placeholder="e.g. DL 01 AB 1234"
              placeholderTextColor={colors.muted}
              value={vehicleNumber}
              onChangeText={text => {
                setVehicleNumber(text);
                if (error) setError('');
              }}
              style={[styles.input, error && styles.inputError]}
            />
            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            {renderDropdown({
              id: 'type',
              label: 'Vehicle Type',
              value: vehicleType,
              placeholder: 'Select vehicle type',
              options: vehicleTypes,
              onSelect: setVehicleType,
            })}

            {renderDropdown({
              id: 'make',
              label: 'Vehicle Make',
              value: vehicleMake,
              placeholder: 'Select vehicle make',
              options: vehicleMakes,
              onSelect: val => {
                setVehicleMake(val);
                setVehicleModel('');
              },
            })}

            {renderDropdown({
              id: 'model',
              label: 'Vehicle Model',
              value: vehicleModel,
              placeholder: vehicleMake
                ? 'Select vehicle model'
                : 'Select make first',
              options: modelOptions,
              disabled: !vehicleMake,
              onSelect: setVehicleModel,
            })}

            {renderDropdown({
              id: 'color',
              label: 'Vehicle Color',
              value: vehicleColor,
              placeholder: 'Select vehicle color',
              options: vehicleColors,
              onSelect: setVehicleColor,
            })}

            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={handleClose}>
                <Text style={styles.secondaryButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.primaryButton}
                onPress={handleSave}>
                <Text style={styles.primaryButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const getStyles = colors =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(15,23,42,0.45)',
      justifyContent: 'center',
      padding: moderateScale(20),
    },

    sheet: {
      backgroundColor: colors.surface,
      borderRadius: moderateScale(18),
      padding: moderateScale(18),
      maxHeight: verticalScale(520),
      elevation: 5,
    },

    formScroll: {flexGrow: 0},

    formContent: {
      gap: verticalScale(12),
      paddingBottom: verticalScale(6),
    },

    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },

    title: {
      fontSize: moderateScale(18),
      fontWeight: '700',
      color: colors.text,
    },

    closeButton: {
      backgroundColor: colors.border,
      paddingHorizontal: scale(12),
      paddingVertical: verticalScale(6),
      borderRadius: moderateScale(10),
    },

    closeButtonText: {
      fontSize: moderateScale(12),
      fontWeight: '600',
      color: colors.text,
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
      backgroundColor: colors.white,
      color: colors.text,
    },

    inputError: {
      borderColor: colors.danger,
    },

    errorText: {
      color: colors.danger,
      fontSize: moderateScale(11),
      fontWeight: '600',
    },

    dropdownContainer: {
      position: 'relative',
      zIndex: 1,
    },

    dropdownContainerActive: {
      zIndex: 999,
      elevation: 10,
    },

    dropdownInput: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: moderateScale(10),
      paddingHorizontal: scale(12),
      paddingVertical: verticalScale(12),
      backgroundColor: colors.white,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },

    dropdownInputDisabled: {
      backgroundColor: colors.border,
    },

    dropdownValue: {
      fontSize: moderateScale(14),
      fontWeight: '600',
      color: colors.text,
    },

    placeholder: {
      fontSize: moderateScale(14),
      fontWeight: '600',
      color: colors.muted,
    },

    dropdownChevron: {
      fontSize: moderateScale(10),
      color: colors.muted,
    },

    dropdownMenu: {
      position: 'absolute',
      top: 52,
      left: 0,
      right: 0,
      height: verticalScale(180),
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: moderateScale(10),
      backgroundColor: colors.white,
      elevation: 20,
      zIndex: 9999,
      overflow: 'hidden',
    },
    dropdownScroll: {
      maxHeight: verticalScale(180),
      flexGrow: 0,
    },

    dropdownContent: {
      paddingVertical: verticalScale(4),
    },

    dropdownItem: {
      paddingHorizontal: scale(12),
      paddingVertical: verticalScale(10),
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },

    dropdownItemText: {
      fontSize: moderateScale(13),
      fontWeight: '600',
      color: colors.text,
    },

    buttonRow: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      gap: scale(12),
      marginTop: verticalScale(4),
    },

    secondaryButton: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: moderateScale(10),
      paddingHorizontal: scale(14),
      paddingVertical: verticalScale(8),
    },

    secondaryButtonText: {
      fontSize: moderateScale(12),
      fontWeight: '700',
      color: colors.text,
    },

    primaryButton: {
      backgroundColor: colors.primary,
      borderRadius: moderateScale(10),
      paddingHorizontal: scale(16),
      paddingVertical: verticalScale(8),
    },

    primaryButtonText: {
      fontSize: moderateScale(12),
      fontWeight: '700',
      color: colors.white,
    },
  });

export default AddVehicleModal;