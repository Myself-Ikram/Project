import React from 'react';
import { View, Dimensions, Image } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';

const { width } = Dimensions.get('window');

// Replace these URLs with your actual banner image URLs
const images = [
  'https://bsmedia.business-standard.com/_media/bs/img/article/2022-01/07/full/20220107211056.jpg',
  'https://akm-img-a-in.tosshub.com/businesstoday/images/story/202309/online_shopping_660_240920092810-sixteen_nine-sixteen_nine.jpg?size=948:533',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRf7l-L9oXJ15LDf9f8uLExOjID1SZ37IR5A&s',
];

const ImageCarousel = () => {
  return (
    <View style={{ marginTop: 10 }}>
      <Carousel
        width={width}
        height={200}
        data={images}
        autoPlay={true}
        autoPlayInterval={3000}
        scrollAnimationDuration={1000}
        renderItem={({ item }) => (
          <Image
            source={{ uri: item }}
            style={{ width: '100%', height: 200, borderRadius: 16 }}
            resizeMode="cover"
          />
        )}
        mode="parallax"
        modeConfig={{
          parallaxScrollingScale: 0.9,
          parallaxScrollingOffset: 50,
        }}
      />
    </View>
  );
};

export default ImageCarousel;
