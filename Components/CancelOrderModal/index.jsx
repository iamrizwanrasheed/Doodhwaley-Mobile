import React, {useState} from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import Checkbox from '../Checkbox';
import styles from './styles';

const CancelOrderModal = ({visible, onClose, onSubmit, orderId}) => {
  const [reasons, setReasons] = useState({
    mistake: false,
    missedItems: false,
    forgotPromo: false,
    other: false,
  });

  const handleCheckbox = key => {
    setReasons(prev => ({
      ...Object.fromEntries(Object.keys(prev).map(k => [k, false])), // uncheck all
      [key]: !prev[key],
    }));
  };

  const handleSubmit = () => {
    const selectedReason = Object.entries(reasons).find(([_, value]) => value);
    onSubmit(selectedReason?.[0] || 'none');
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <ScrollView>
            <TouchableOpacity
              style={styles.option}
              onPress={() => handleCheckbox('mistake')}>
              <Checkbox
                checked={reasons.mistake}
                onChange={() => handleCheckbox('mistake')}
              />
              <Text style={styles.text}>Placed order by mistake</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.option}
              onPress={() => handleCheckbox('missedItems')}>
              <Checkbox
                checked={reasons.missedItems}
                onChange={() => handleCheckbox('missedItems')}
              />
              <Text style={styles.text}>
                Missed some items so I will place another order.
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.option}
              onPress={() => handleCheckbox('forgotPromo')}>
              <Checkbox
                checked={reasons.forgotPromo}
                onChange={() => handleCheckbox('forgotPromo')}
              />
              <Text style={styles.text}>
                Forgot to apply promo so I will place another order.
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.option}
              onPress={() => handleCheckbox('other')}>
              <Checkbox
                checked={reasons.other}
                onChange={() => handleCheckbox('other')}
              />
              <Text style={styles.text}>Other</Text>
            </TouchableOpacity>
          </ScrollView>

          <View style={styles.buttonRow}>
            <TouchableOpacity onPress={handleSubmit} style={styles.submitBtn}>
              <Text style={styles.submitText}>Submit</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default CancelOrderModal;
