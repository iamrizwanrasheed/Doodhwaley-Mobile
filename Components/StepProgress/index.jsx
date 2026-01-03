import React from 'react';
import {View, Text} from 'react-native';
import {Check} from 'phosphor-react-native';
import styles from './styles';

const StepProgress = ({currentStep, type = 'order'}) => {
  const steps =
    type === 'order'
      ? ['Your Bill', 'Place Order', 'Completed']
      : ['Your Bill', 'Subscribe', 'Completed'];

  return (
    <View style={styles.container}>
      {steps.map((label, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = index === currentStep;
        const isLast = index === steps.length - 1;

        return (
          <React.Fragment key={index}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <View style={styles.stepContainer}>
                <View
                  style={[
                    styles.circle,
                    isCompleted && styles.completedCircle,
                    isCurrent && !isCompleted && styles.currentCircle,
                  ]}>
                  {isCompleted ? (
                    <Check size={16} color="#fff" />
                  ) : (
                    <View style={styles.innerDot} />
                  )}
                </View>
                <Text
                  style={[
                    styles.label,
                    isCompleted || isCurrent
                      ? styles.activeLabel
                      : styles.inactiveLabel,
                  ]}>
                  {`${index + 1}.${label}`}
                </Text>
              </View>
              {!isLast && (
                <View
                  style={[
                    styles.line,
                    index < currentStep - 1
                      ? styles.completedLine
                      : styles.pendingLine,
                  ]}
                />
              )}
            </View>
          </React.Fragment>
        );
      })}
    </View>
  );
};

export default StepProgress;
