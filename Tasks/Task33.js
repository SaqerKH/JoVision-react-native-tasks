import React, { useRef, useState } from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import Video, { ViewType } from 'react-native-video';
import { styles } from '../Styles/styles';

const Task33 = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (hasEnded) {
      video.seek(0);
      video.resume();
      setHasEnded(false);
      setIsPlaying(true);
      return;
    }

    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      video.resume();
      setHasStarted(true);
      setIsPlaying(true);
    }
  };

  const handleEnd = () => {
    setHasEnded(true);
    setIsPlaying(false);
  };

  const icon = hasEnded ? '↻' : isPlaying ? '❚❚' : '▶';

  return (
    <View style={styles.screen}>
      <View style={styles.videoBox}>
        <Video
          ref={videoRef}
          source={require('../Resource/video1.mp4')}
          style={styles.videoFill}
          controls={false}
          paused
          resizeMode="contain"
          viewType={ViewType.TEXTURE}
          onEnd={handleEnd}
          onPlaybackStateChanged={({ isPlaying: playing }) => setIsPlaying(playing)}
          onError={(error) => console.log('Video error:', error)}
        />

        {!hasStarted && (
          <Image
            source={require('../Resource/videoPoster.jpg')}
            style={styles.posterImage}
            resizeMode="cover"
          />
        )}

        <Pressable style={styles.tapZone} onPress={togglePlayback}>
          <View style={[styles.playIndicator, isPlaying && styles.playIndicatorPlaying]}>
            <Text style={styles.playIndicatorIcon}>{icon}</Text>
          </View>
        </Pressable>
      </View>

      <Text style={styles.heading}>My Video</Text>
    </View>
  );
};

export default Task33;