import React, { useState } from 'react';
import { View, Text } from 'react-native';
import Video, { ViewType } from 'react-native-video';
import { styles } from '../Styles/styles';

const Task32 = () => {
  const [status, setStatus] = useState('Loading video...'); // DEBUG: shows load result on screen

  return (
    <View style={styles.screen}>

      <Video
        source={require('../Resource/video1.mp4')}
        style={styles.video}
        controls
        resizeMode="contain"
        onLoad={(data) => setStatus(`Loaded: ${data.duration.toFixed(1)} seconds`)} // DEBUG
        onError={(error) => {
          console.log('Video error:', error);
          setStatus('Error: ' + JSON.stringify(error)); // DEBUG
        }}
        viewType={ViewType.TEXTURE}
      />
      <Text style={styles.heading}>My Video</Text>
    </View>
  );
};

export default Task32;