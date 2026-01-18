// import React, { forwardRef, useImperativeHandle } from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import Animated, {
//     useSharedValue,
//     useAnimatedStyle,
//     withTiming,
//     Easing,
//     runOnJS,
// } from 'react-native-reanimated';

// const Toast = forwardRef((props) => {
//     const opacity = useSharedValue(0);
//     const translateY = useSharedValue(100);

//     const showToast = (message, duration = 3000, type = 'info') => {
//         opacity.value = withTiming(1, {
//             duration: 300,
//             easing: Easing.out(Easing.ease),
//         });
//         translateY.value = withTiming(0, {
//             duration: 300,
//             easing: Easing.out(Easing.ease),
//         });

//         setTimeout(() => {
//             hideToast();
//         }, duration);
//     };

//     const hideToast = () => {
//         opacity.value = withTiming(0, {
//             duration: 300,
//             easing: Easing.in(Easing.ease),
//         });
//         translateY.value = withTiming(100, {
//             duration: 300,
//             easing: Easing.in(Easing.ease),
//         });
//     };

//     useImperativeHandle(ref, () => ({
//         show: showToast,
//         hide: hideToast,
//     }));

//     const animatedStyle = useAnimatedStyle(() => {
//         return {
//             opacity: opacity.value,
//             transform: [{ translateY: translateY.value }],
//         };
//     });
//     console.log({ props });


//     return (
//         <Animated.View style={[styles.container, animatedStyle]}>
//             <View style={styles.toast}>
//                 <Text style={styles.message}>{props.message || 'Please try again!'} </Text>
//             </View>
//         </Animated.View>
//     );
// });

// const styles = StyleSheet.create({
//     container: {
//         position: 'absolute',
//         bottom: 50,
//         left: 0,
//         right: 0,
//         alignItems: 'center',
//         zIndex: 999,
//     },
//     toast: {
//         backgroundColor: 'rgba(0,0,0,0.8)',
//         paddingHorizontal: 20,
//         paddingVertical: 12,
//         borderRadius: 25,
//         marginHorizontal: 20,
//     },
//     message: {
//         color: 'white',
//         fontSize: 14,
//         textAlign: 'center',
//     },
// });

// export default Toast;