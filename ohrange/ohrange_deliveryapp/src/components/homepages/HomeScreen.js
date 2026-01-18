import React from 'react';
import { View, ScrollView } from 'react-native';
import Header from './header';
import SearchBar from './Searchgbar';
import Banner from './Banner';
import CategoryList from './Categorylist';
import RecommendedProducts from './RecommandProducts';
import FloatingSellButton from './FloatingSellButton';
import StoresPage from './StoresPage';




const HomeScreen = () => {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <Header />
      <SearchBar />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Banner />
        <CategoryList/>
         <StoresPage/> 
        <RecommendedProducts />
      </ScrollView>
      <FloatingSellButton />
    </View>
  );
};

export default HomeScreen;
