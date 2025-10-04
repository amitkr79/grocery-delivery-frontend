import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import {adData, categories} from '@utils/dummyData';
import AdCarousal from './AdCarousal';
import CustomText from '@components/ui/CustomText';
import {Fonts} from '@utils/Constants';
import CategoryContainer from './CategoryContainer';

const Content = () => {
  return (
    <View style={styles.container}>
      {/* adds banner */}
      <AdCarousal adData={adData} />
      <CustomText variants="h5" fontFamily={Fonts.SemiBold}>Grocery & Kitchen</CustomText>
      <CategoryContainer data={categories} />

      <CustomText variants="h5" fontFamily={Fonts.SemiBold}> Best Seller</CustomText>
      <CategoryContainer data={categories} />
      <CustomText variants="h5" fontFamily={Fonts.SemiBold}> Snacks & Dry Fruits</CustomText>
      <CategoryContainer data={categories} />
      <CustomText variants="h5" fontFamily={Fonts.SemiBold}> Home & Life</CustomText>
      <CategoryContainer data={categories} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
  },
});

export default Content;
