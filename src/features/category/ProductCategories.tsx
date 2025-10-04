import {View, Text, StyleSheet, ActivityIndicator} from 'react-native';
import React, {useEffect, useState} from 'react';
import CustomHeader from '@components/ui/CustomHeader';
import { Colors } from '@utils/Constants';
import Sidebar from './Sidebar';
import { getAllCategories, getProductByCategoryId } from '@service/productService';
import ProductList from './ProductList';
import WithCart from '@features/cart/WithCart';

const ProductCategories = () => {
  const [categories, setCategories] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [product, setProduct] = useState<any[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState<boolean>(true);
  const [productLoading, setProductLoading] = useState<boolean>(false);
// fetching categories
  useEffect(()=>{

      const fetchCategories = async ()=>{
        try {
          setCategoriesLoading(true)
          const data = await getAllCategories()
          setCategories(data)
          if(data && data?.length > 0){
            setSelectedCategory(data[0])
          }
        } catch (error) {
          console.log("Error fetching categores",error)
        } finally{
          setCategoriesLoading(false)
        }
      }
      fetchCategories()
  },[])

  //fetching categories proudct

  useEffect(()=>{
    const fetchProduct = async (categoryId:string)=>{
      try {
        setProductLoading(true)
        const data = await getProductByCategoryId(categoryId)
        setProduct(data)
      } catch (error) {
        console.log("Error fetching products",error)
      }finally{
        setProductLoading(false)
      }
    } 

    if(selectedCategory?._id){
      fetchProduct(selectedCategory?._id)
    }
  },[selectedCategory])

  return (
    <View style={styles.mainContainer}>
      <CustomHeader title={selectedCategory?.name || 'Categories'} search />

      <View style={styles.subContainer}>
        {
          categoriesLoading ? 
          <ActivityIndicator size='small' color={Colors.border} />
          :
          <Sidebar 
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryPress={(category:any)=>setSelectedCategory(category)}
          />
        }

        {
          productLoading ?
            <ActivityIndicator
              size="large"
              color={Colors.border}
              style={styles.center}
            />
           :
            <ProductList data={product || []}/>
          
        }
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  subContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default WithCart(ProductCategories);
