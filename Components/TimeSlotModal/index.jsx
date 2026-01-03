import React, {useEffect, useState} from 'react';
import {Modal, View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {Config} from '../../Constants';

const TimeSlotModal = ({visible, onClose, onSelect, type}) => {
  const [selectedSlot, setSelectedSlot] = useState('06:00 - 10:00 AM');
  const [selectedDay, setSelectedDay] = useState('Tomorrow');
  const [days, setDays] = useState([]);

  const timeSlots = [
    {label: '06:00 - 10:00 AM', disabled: false},
    {label: '04:00 - 08:00 PM', disabled: false},
  ];

  useEffect(() => {
    onSelect(selectedSlot);
  }, [selectedSlot, onSelect]);

  useEffect(() => {
    const getDayName = date => {
      const days = [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ];
      return days[date.getDay()];
    };

    const getNextTwoDays = () => {
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const dayAfterTomorrow = new Date(today);
      dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 2);

      return [
        {
          label: 'Tomorrow',
          day: getDayName(tomorrow),
        },
        {
          label: getDayName(dayAfterTomorrow),
          day: getDayName(dayAfterTomorrow),
        },
      ];
    };

    if (type === 'deliveryDate') {
      const nextDays = getNextTwoDays();
      setDays(nextDays);
      setSelectedDay(nextDays?.[0]?.label);
    }
  }, [type]);

  useEffect(() => {
    if (type !== 'timeSlot') {
      onSelect(days?.[0]?.label);
    }
  }, [type, days, onSelect]);

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          {/* Clock Icon */}
          <View style={styles.iconContainer}>
            <Text style={{fontSize: 30}}>🕒</Text>
            <Text style={styles.title}>
              {type === 'timeSlot'
                ? 'Select Estimated Time'
                : 'Select Delivery Date'}
            </Text>
          </View>

          {/* Time Slot Options */}
          {type === 'timeSlot' ? (
            <View style={styles.timeSlotContainer}>
              {timeSlots.map(slot => (
                <TouchableOpacity
                  key={slot.label}
                  style={styles.option}
                  onPress={() => !slot.disabled && setSelectedSlot(slot.label)}
                  disabled={slot.disabled}>
                  <View
                    style={[
                      styles.radio,
                      {
                        borderColor: slot.disabled
                          ? '#ccc'
                          : selectedSlot === slot.label
                          ? '#008000'
                          : '#000',
                        backgroundColor:
                          selectedSlot === slot.label && !slot.disabled
                            ? '#008000'
                            : '#fff',
                      },
                    ]}
                  />
                  <Text
                    style={[
                      styles.label,
                      {color: slot.disabled ? '#aaa' : '#000'},
                    ]}>
                    {slot.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <View style={styles.timeSlotContainer}>
              {days?.map(day => (
                <TouchableOpacity
                  key={day?.label}
                  style={styles.option}
                  onPress={() => setSelectedDay(day?.label)}>
                  <View
                    style={[
                      styles.radio,
                      {
                        borderColor: day?.disabled
                          ? '#ccc'
                          : selectedDay === day?.label
                          ? '#008000'
                          : '#000',
                        backgroundColor:
                          selectedDay === day?.label ? '#008000' : '#fff',
                      },
                    ]}
                  />
                  <Text
                    style={[
                      styles.label,
                      {color: day?.disabled ? '#aaa' : '#000'},
                    ]}>
                    {day?.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Buttons */}
          <View style={styles.buttons}>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.cancel}>CANCEL</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                if (type === 'timeSlot') {
                  onSelect(selectedSlot);
                } else {
                  onSelect(selectedDay);
                }
                onClose();
              }}>
              <View style={styles.doneButton}>
                <Text style={styles.doneText}>DONE</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default TimeSlotModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#000000aa',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    width: 300,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 20,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    marginRight: 10,
  },
  label: {
    fontSize: 16,
  },
  buttons: {
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancel: {
    fontSize: 16,
    color: '#666',
  },
  doneButton: {
    backgroundColor: Config.baseColor,
    borderRadius: 5,
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  doneText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
});
