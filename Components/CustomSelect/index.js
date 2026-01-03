import React, {useState, useRef, useEffect} from 'react';
import {View, Text, TouchableOpacity, FlatList, Pressable} from 'react-native';
import {CaretDown} from 'phosphor-react-native';
import styles from './styles';
const CustomSelect = ({
  options = [],
  value = null,
  onSelect = () => {},
  placeholder = 'Select...',
  labelKey = null,
  valueKey = null,
  disabled = false,
  style = {},
}) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef();

  const getLabel = item => (labelKey ? item[labelKey] : item?.toString());
  const getValue = item => (valueKey ? item[valueKey] : item);

  // useEffect(() => {
  //   const hideDropdown = () => setShowDropdown(false);
  //   const listener = () => hideDropdown();
  //   if (showDropdown) {
  //     document?.addEventListener?.('click', listener); // for web
  //   }
  //   return () => {
  //     document?.removeEventListener?.('click', listener);
  //   };
  // }, [showDropdown]);

  return (
    <View style={{position: 'relative', zIndex: 1000}}>
      <TouchableOpacity
        style={[styles.selectBox, disabled && styles.disabledBox, style]}
        onPress={() => !disabled && setShowDropdown(prev => !prev)}
        activeOpacity={0.8}>
        <Text style={[styles.selectText, !value && styles.placeholder]}>
          {value ? getLabel(value) : placeholder}
        </Text>
        <CaretDown />
      </TouchableOpacity>

      {showDropdown && (
        <View style={styles.dropdown}>
          <FlatList
            data={options}
            keyExtractor={(_, index) => index.toString()}
            renderItem={({item}) => (
              <Pressable
                style={styles.option}
                onPress={() => {
                  onSelect(getValue(item));
                  setShowDropdown(false);
                }}>
                <Text style={styles.optionText}>{getLabel(item)}</Text>
              </Pressable>
            )}
          />
        </View>
      )}
    </View>
  );
};

export default CustomSelect;
