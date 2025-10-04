import { useCartStore } from "@state/cardStore";
import { FC } from "react";
import { StyleSheet, View } from "react-native";
import CartSummary from "./CartSummary";
import CartAnimationWrapper from "./CartAnimationWrapper";


const WithCart = <P extends Object>(WrappedComponent:React.ComponentType<P>):FC<P> =>{
    const WithCartComponent:FC<P>=(props)=>{
        const cart = useCartStore(state=>state.cart)
        const cartCount = cart.reduce((acc,item)=>acc+item.count,0)
        return (
            <View style={styles.container}>
                <WrappedComponent {...props} />

                <CartAnimationWrapper cartCount={cartCount} >
                    <CartSummary
                        cartCount={cartCount}
                        cartImage={cart![0]?.item?.image || null}
                    />
                </CartAnimationWrapper>
            </View>
        )
    }
    return WithCartComponent;
}

const styles = StyleSheet.create({
    container:{
        flex:1
    }
})

export default WithCart