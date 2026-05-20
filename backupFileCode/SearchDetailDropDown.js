import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { scale, vScale } from '../../../Normalization';
import { AntDesign } from '@expo/vector-icons';
import { DARKGRAY, LIGHTGRAY, SELECTBLACK, WHITE } from '../../../color';
import { useRef, useState } from 'react';

const SearchDetailDropDown = () => {
  const [isDropdownVisible, setDropdownVisible] = useState(false);
  const animatedHeight = useRef(new Animated.Value(0)).current;
  const [dropDownToggle, setDropDownToggle] = useState(false);
  const buttonRotation = useRef(new Animated.Value(0)).current;

  const spin = buttonRotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const toggleDropdown = () => {
    if (isDropdownVisible) {
      Animated.timing(animatedHeight, {
        toValue: 0,
        duration: 500,
        easing: Easing.ease,
        useNativeDriver: false,
      }).start(() => {
        setDropdownVisible(false);
      });

      Animated.spring(buttonRotation, {
        toValue: 0,
        duration: 500,
        useNativeDriver: false,
      }).start();
    } else {
      setDropdownVisible(true);
      Animated.timing(animatedHeight, {
        toValue: 80, // 높이를 메뉴 항목 수에 맞게 설정
        duration: 500,
        easing: Easing.ease,
        useNativeDriver: false,
      }).start();
      Animated.spring(buttonRotation, {
        toValue: 1,
        duration: 500,
        useNativeDriver: false,
      }).start();
    }
  };

  return (
    <View style={styles.dropDownCon}>
      <Pressable onPress={toggleDropdown}>
        <View style={styles.dropDownItemBox}>
          <Text style={styles.dropDownActiveText}>
            {dropDownToggle ? '최신순' : '오래된순'}
          </Text>
          <Animated.View style={{ transform: [{ rotate: spin }] }}>
            <AntDesign name="down" size={14} color={DARKGRAY} />
          </Animated.View>
        </View>
      </Pressable>

      <Animated.View
        style={{
          position: 'absolute',
          top: 20,
          right: 5,
          height: animatedHeight,

          backgroundColor: WHITE,
          width: 60,
          borderColor: LIGHTGRAY,
          elevation: 2,
          borderBottomRightRadius: 10,
          borderBottomLeftRadius: 10,
          overflow: 'hidden',
        }}
      >
        <Pressable
          onPress={() => {
            if (!dropDownToggle) {
              setDropDownToggle(true);
              toggleDropdown();
            }
          }}
        >
          <View
            style={{
              width: 60,
              height: 40,
              alignItems: 'center',
              justifyContent: 'center',
              borderBottomWidth: 1,
              borderBottomColor: LIGHTGRAY,
            }}
          >
            <Text
              style={[
                styles.dropDownSelectText,
                { color: dropDownToggle ? 'gray' : SELECTBLACK },
              ]}
            >
              최신순
            </Text>
          </View>
        </Pressable>
        <Pressable
          onPress={() => {
            if (dropDownToggle) {
              setDropDownToggle(false);
              toggleDropdown();
            }
          }}
        >
          <View
            style={{
              width: 60,
              height: 40,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text
              style={[
                styles.dropDownSelectText,
                { color: dropDownToggle ? SELECTBLACK : 'gray' },
              ]}
            >
              오래된순
            </Text>
          </View>
        </Pressable>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  dropDownCon: {
    width: '100%',

    alignItems: 'flex-end',
    marginTop: vScale(15),
    position: 'relative',
    zIndex: 1,
    overflow: 'visible',
  },
  dropDownItemBox: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  dropDownActiveText: {
    color: DARKGRAY,
    fontSize: scale(12),
    marginRight: 10,
  },

  dropDownSelectText: {
    fontSize: scale(12),
  },
  dropDownMenuContainer: {
    position: 'absolute',
    top: 50,
    right: 0,
    zIndex: 9999, // Ensure the dropdown menu is on top
    overflow: 'visible',
  },
});

export default SearchDetailDropDown;
