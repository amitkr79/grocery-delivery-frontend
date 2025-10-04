import { View, StyleSheet } from 'react-native';
import React, { FC } from 'react';
import { Colors, Fonts } from '@utils/Constants';
import CustomText from '@components/ui/CustomText';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { RFValue } from 'react-native-responsive-fontsize';

const ReportItem: FC<{
  iconName: string;
  underline?: boolean;
  price: number;
  title: string;
}> = ({ iconName, underline, title, price }) => {
  return (
    <View style={styles.reportItemRow}>
      <View style={styles.titleRow}>
        <Icon
          name={iconName}
          style={{ opacity: 0.6 }}
          size={RFValue(14)}
          color={Colors.text}
        />
        <CustomText
          style={{
            textDecorationLine: underline ? 'underline' : 'none',
            textDecorationStyle: 'dashed',
            flexShrink: 1,
          }}
          variants="h8"
        >
          {title}
        </CustomText>
      </View>
      <CustomText variants="h8">₹{price}</CustomText>
    </View>
  );
};

const BillDetails: FC<{ totalItemPrice: number }> = ({ totalItemPrice }) => {
  return (
    <View style={styles.container}>
      <CustomText style={styles.headerText} fontFamily={Fonts.SemiBold}>
        Bill Details
      </CustomText>

      <View style={styles.billList}>
        <ReportItem iconName="article" title="Item total" price={totalItemPrice} />
        <ReportItem iconName="pedal-bike" title="Delivery charge" price={29} />
        <ReportItem iconName="shopping-bag" title="Handling charge" price={2} />
        <ReportItem iconName="cloudy-snowing" title="Surge charge" price={3} />
      </View>

      <View style={styles.totalRow}>
        <CustomText
          variants="h7"
          style={styles.totalText}
          fontFamily={Fonts.SemiBold}
        >
          Grand Total
        </CustomText>
        <CustomText style={styles.totalText} fontFamily={Fonts.SemiBold}>
          ₹{totalItemPrice + 34}
        </CustomText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginVertical: 15,
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  headerText: {
    fontSize: RFValue(14),
    marginBottom: 10,
  },
  billList: {
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    borderColor: Colors.border,
    paddingVertical: 10,
    gap: 8,
  },
  reportItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  totalRow: {
    marginTop: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  totalText: {
    fontSize: RFValue(14),
  },
});

export default BillDetails;
