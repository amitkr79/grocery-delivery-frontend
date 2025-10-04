import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Platform,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
import CustomHeader from '@components/ui/CustomHeader';
import {Colors, Fonts} from '@utils/Constants';
import OrderList from './OrderList';
import CustomText from '@components/ui/CustomText';
import {RFValue} from 'react-native-responsive-fontsize';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import BillDetails from './BillDetails';
import {useCartStore} from '@state/cardStore';
import {useAuthStore} from '@state/authStore';
import {hocStyles} from '@styles/GlobalStyles';
import {SafeAreaView} from 'react-native-safe-area-context';
import ArrowButton from '@components/ui/ArrowButton';
import { createOrder } from '@service/orderService';
import { navigate } from '@utils/NavigationUtils';
import { tokenStorage } from '@state/storage';
const ProductOrder = () => {

  const {getTotalPrice, cart, clearCart} = useCartStore();
  const {user, setCurrentOrder, currentOrder} = useAuthStore();
  const [loading,setLoading] = useState(false)
  const totalItemPrice = getTotalPrice();

  console.log(cart[0])
  //placing order logic
  const handlePlaceOrder = async ()=>{
    
    if(currentOrder!==null){
      Alert.alert("Let your first order to be delivered.")
    }
    const formattedData = cart.map((item)=>({
      id:item?._id,
      item:item?._id,
      count:item?.count
    }))
    if(formattedData.length==0){
      Alert.alert("Add any items to place order")
      return 
    }
    setLoading(true);
    const data = await createOrder(formattedData,totalItemPrice)
    if(data!=null){
      setCurrentOrder(data);
      clearCart()
      navigate('OrderSuccess',{...data})
    }else{
      Alert.alert("There was an error")
    }

    setLoading(false)
  }


  // const handlePlaceOrder = async ()=>{
  //   tokenStorage.delete("accessToken");
  //   tokenStorage.delete("refreshToken");
    
  //   // 2. Clear any user data (optional)
  //   // useAuthStore.getState().clearUser();
    
  //   // 3. Navigate to login screen
  //   navigate("CustomerLogin") // Replace with your login screen name
    
  //   // Optional: Show confirmation message
  //   Alert.alert("Logged out", "Please login again to continue");
  // }
  return (
    <View style={styles.container}>
      <CustomHeader title="Checkout" />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}>
        <OrderList />

        {/* coupon card  */}
        <View style={styles.flexRowBetween}>
          <View style={styles.flexRow}>
            <Image
              source={require('@assets/icons/coupon.png')}
              style={{width: 25, height: 25}}
            />
            <CustomText variants="h6" fontFamily={Fonts.SemiBold}>
              Use Coupons
            </CustomText>
          </View>
          <Icon name="chevron-right" size={RFValue(16)} color={Colors.text} />
        </View>

        <BillDetails totalItemPrice={totalItemPrice} />

        {/* cacellationpolicy */}

        <View style={styles.flexRowBetween}>
          <View>
            <CustomText variants="h8" fontFamily={Fonts.SemiBold}>
              Cancellation Policy
            </CustomText>
            <CustomText
              variants="h9"
              style={styles.cancelText}
              fontFamily={Fonts.SemiBold}>
              Orders cannot be cancelled once packed for delivery, In case of
              unexpected delays, refund will be provided, if applicable
            </CustomText>
          </View>
        </View>
      </ScrollView>

      <View style={hocStyles.cartContainer}>
        <View style={styles.abosoluteContainer}>
          <View style={styles.addressConatiner}>
            <View style={styles.flexRow}>
              <Image
                source={require('@assets/icons/home.png')}
                style={{width: 20, height: 20}}
              />
              <View style={{width: '75%'}}>
                <CustomText variants="h8" fontFamily={Fonts.Medium}>
                  Delivering to Home
                </CustomText>
                <CustomText
                  variants="h8"
                  numberOfLines={2}
                  style={{opacity: 0.6}}
                  fontFamily={Fonts.Medium}>
                  {user?.address ||
                    'near air avenue hotel Hunasamarnahalli,Banglore'}
                </CustomText>
              </View>
            </View>

            {/* todo->popup one modal to Change the address  */}
            <TouchableOpacity>
              <CustomText
                variants="h8"
                style={{color: Colors.secondary}}
                fontFamily={Fonts.Medium}>
                Change
              </CustomText>
            </TouchableOpacity>
          </View>
          <View style={styles.paymentGateway}>
            <View style={{width: '30%'}}>
              <CustomText fontSize={RFValue(6)} fontFamily={Fonts.Regular}>
                💵PAY USING
              </CustomText>
              <CustomText
                variants="h9"
                style={{marginTop: 2}}
                fontFamily={Fonts.Regular}>
                Cash on Delivery
              </CustomText>
            </View>

            <View style={{width:'70%'}}>
                <ArrowButton
                    loading={loading}
                    price={totalItemPrice}
                    title="Place Order"
                    onPress={handlePlaceOrder}
                />
            </View>

          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    backgroundColor: Colors.backgroundSecondary,
    padding: 10,
    paddingBottom: 250,
  },
  flexRowBetween: {
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    flexDirection: 'row',
    borderRadius: 'row',
  },
  flexRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  cancelText: {
    marginTop: 4,
    opacity: 0.6,
  },
  paymentGateway: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 14,
    paddingTop: 10,
  },
  addressConatiner: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingBottom: 10,
    borderBottomWidth: 0.7,
    borderColor: Colors.border,
  },
  abosoluteContainer: {
    marginVertical: 15,
    marginBottom: Platform.OS == 'ios' ? 30 : 30,
  },
});

export default ProductOrder;
