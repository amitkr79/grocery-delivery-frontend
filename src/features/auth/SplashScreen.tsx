import { View, Text, StyleSheet, Image, Alert } from 'react-native'
import React, { FC, useEffect } from 'react'
import { Colors } from '@utils/Constants'
import Logo from '@assets/images/logo.jpeg'
import { screenHeight, screenWidth } from '@utils/Scaling'
import { navigate, resetAndNavigate } from '@utils/NavigationUtils'
import GeoLocation from '@react-native-community/geolocation'
import { useAuthStore } from '@state/authStore'
import { tokenStorage } from '@state/storage'
import {jwtDecode} from 'jwt-decode'
import { refetchUser, refresh_token } from '@service/authService'
import Geolocation from '@react-native-community/geolocation'
GeoLocation.setRNConfiguration({
    skipPermissionRequests:false,
    authorizationLevel:'always',
    enableBackgroundLocationUpdates:true,
    locationProvider:'auto'
})
interface DecodeToken{
    exp:number
}

const SplashScreen:FC = () => {
    const {user,setUser} = useAuthStore()
    const tokenCheck = async()=>{
        const accessToken = tokenStorage.getString('accessToken') as string
        const refreshToken = tokenStorage.getString('refreshToken') as string

        if(accessToken){
            const decodedAccessToken = jwtDecode<DecodeToken>(accessToken)
            const decodedRefreshToken = jwtDecode<DecodeToken>(refreshToken)

            const currentTime=Date.now()/1000;
            if(decodedAccessToken?.exp<currentTime){
                resetAndNavigate("CustomerLogin")
                Alert.alert("Session Expired","Please login again")
                return false
            }

            if(decodedAccessToken?.exp<currentTime){
                try {
                    refresh_token()
                    await refetchUser(setUser)
                } catch (error) {
                    console.log(error)
                    Alert.alert("There was an error refreshing token!")
                    return false
                }
            }
            

            if(user?.role==="Customer"){
                resetAndNavigate("ProductDashboard")
            }else{
                resetAndNavigate("DeliveryDashboard")
            }
            return true
        }

        resetAndNavigate('CustomerLogin')
        return false
    }
    useEffect(()=>{
        const initialStartup = async ()=>{
            try {
                Geolocation.requestAuthorization()
                tokenCheck()
            } catch (error) {
                Alert.alert("Sorry we need location service to give you better shoping experience")
            }
        }
        const timeoutId = setTimeout(initialStartup,1000)
        return ()=>clearTimeout(timeoutId)
    },[])
  return (
    <View style={styles.container}>
      <Image source={Logo} style={styles.logoImage}/>
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        backgroundColor:Colors.primary,
        flex:1,
        justifyContent:'center',
        alignItems:'center'
    },
    logoImage:{
        height:screenHeight*0.4,
        width:screenWidth*0.4,
        resizeMode:'contain'
    }
})

export default SplashScreen