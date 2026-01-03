import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  StyleSheet,
  Animated,
  FlatList,
} from 'react-native';
import {format, addDays, subDays} from 'date-fns';
import {Config} from '../../Constants';

const {width} = Dimensions.get('window');
const BOX_SIZE = width * 0.16;
const CONTAINER_SIZE = width * 0.95;

const DateSlider = ({date}) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [dates, setDates] = useState(generateDates(selectedDate));
  const scrollViewRef = useRef(null);
  const lastScrollX = useRef(0);

  function generateDates(centerDate) {
    const datesArray = [];
    for (let i = -2; i <= 2; i++) {
      datesArray.push(addDays(centerDate, i));
    }
    return datesArray;
  }

  const handleDateChange = direction => {
    const newDate =
      direction === 'next'
        ? addDays(selectedDate, 1)
        : subDays(selectedDate, 1);
    setSelectedDate(newDate);
    setDates(generateDates(newDate));
    date?.(newDate);
    scrollToCenter();
  };

  const scrollToCenter = () => {
    const centerPosition = BOX_SIZE * 2;
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToOffset({
        offset: centerPosition,
        animated: true,
      });
      lastScrollX.current = centerPosition;
    }
  };

  const handleScroll = event => {
    const currentScrollX = event.nativeEvent.contentOffset.x;
    const direction = currentScrollX > lastScrollX.current ? 'next' : 'prev';
    const diff = Math.abs(currentScrollX - lastScrollX.current);

    if (diff >= BOX_SIZE) {
      // Changed from BOX_SIZE/2 to full BOX_SIZE
      handleDateChange(direction);
    }
  };

  const handleDatePress = selectedDay => {
    setSelectedDate(selectedDay);
    setDates(generateDates(selectedDay));
    date?.(selectedDay);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.arrow}
        onPress={() => handleDateChange('prev')}>
        <Text style={styles.arrowText}>←</Text>
      </TouchableOpacity>

      <FlatList
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        snapToInterval={BOX_SIZE}
        decelerationRate={0.95} // Added deceleration rate
        onScroll={Animated.event(
          // Changed to onScroll from onMomentumScrollEnd
          [{nativeEvent: {contentOffset: {x: new Animated.Value(0)}}}],
          {
            useNativeDriver: false,
            listener: handleScroll,
          },
        )}
        scrollEventThrottle={16}
        pagingEnabled
        initialScrollIndex={2} // Added to start at center
        getItemLayout={(data, index) => ({
          // Added getItemLayout for better performance
          length: BOX_SIZE,
          offset: BOX_SIZE * index,
          index,
        })}
        data={dates}
        keyExtractor={(item, index) => `${item.toISOString()}-${index}`}
        renderItem={({item: dateItem}) => (
          <TouchableOpacity
            onPress={() => handleDatePress(dateItem)}
            style={[
              styles.dateBox,
              dateItem.toDateString() === selectedDate.toDateString() &&
                styles.selectedDate,
            ]}>
            <Text
              style={[
                styles.dayText,
                dateItem.toDateString() === selectedDate.toDateString() &&
                  styles.selectedText,
              ]}>
              {format(dateItem, 'EEE')}
            </Text>
            <Text
              style={[
                styles.dateText,
                dateItem.toDateString() === selectedDate.toDateString() &&
                  styles.selectedText,
              ]}>
              {format(dateItem, 'd')}
            </Text>
            <Text
              style={[
                styles.monthText,
                dateItem.toDateString() === selectedDate.toDateString() &&
                  styles.selectedText,
              ]}>
              {format(dateItem, 'MMM')}
            </Text>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        style={styles.arrow}
        onPress={() => handleDateChange('next')}>
        <Text style={styles.arrowText}>→</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CONTAINER_SIZE,
    height: BOX_SIZE,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    alignSelf: 'center',
    overflow: 'hidden',
  },
  scrollContent: {
    height: BOX_SIZE,
    alignItems: 'center',
    flexGrow: 0,
  },
  dateBox: {
    width: BOX_SIZE,
    height: BOX_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    margin: 2,
    borderRadius: 8,
  },
  selectedDate: {
    backgroundColor: Config.baseColor,
  },
  dayText: {
    fontSize: 12,
    color: '#666',
  },
  dateText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginVertical: 2,
  },
  monthText: {
    fontSize: 12,
    color: '#666',
  },
  arrow: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowText: {
    fontSize: 20,
    color: '#007AFF',
  },
  selectedText: {
    color: 'white',
  },
});

export default DateSlider;
