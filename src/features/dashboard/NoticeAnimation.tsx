import {View, Text, StyleSheet, Animated} from 'react-native';
import React, {FC} from 'react';
import {NoticeHeight} from '@utils/Scaling';
import Notice from '@components/dashboard/Notice';

const NOTICE_HEIGHT = -(NoticeHeight + 12);
const NoticeAnimation: FC<{
  noticePostion: Animated.Value;
  children: React.ReactElement;
}> = ({noticePostion, children}) => {
  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.noticeContainer,
          {transform: [{translateY: noticePostion}]},
        ]}>
            <Notice/>
        </Animated.View>
        <Animated.View style={[styles.contentContainer,{
            paddingTop:noticePostion.interpolate({
                inputRange:[NOTICE_HEIGHT,0],
                outputRange:[0,NOTICE_HEIGHT+20]
            })
        }]}>
            {children}
        </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  noticeContainer: {
    width: '100%',
    zIndex: 999,
    position: 'absolute',
  },
  contentContainer: {
    flex: 1,
    width: '100%',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});

export default NoticeAnimation;
