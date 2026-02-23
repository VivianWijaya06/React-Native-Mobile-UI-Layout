import React from 'react';
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View, } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.profileSection}>
        <Image source={require('../../assets/images/profile.jpg')} style={styles.profileImage}/>
        <Text style={styles.username}>Loopy</Text>
      </View>

      <View style={styles.tabSection}>
        <TouchableOpacity style={[styles.tabButton, styles.leftTab]} onPress={() => Alert.alert('Button 1 Pressed')}>
          <Text style={styles.tabText}>Button 1</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tabButton, styles.rightTab]} onPress={() => Alert.alert('Button 2 Pressed')}>
          <Text style={styles.tabText}>Button 2</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.contentSection}>
        <Image source={require('../../assets/images/loopy1.jpg')} style={styles.gridImage} />
        <Image source={require('../../assets/images/loopy2.jpg')} style={styles.gridImage} />
        <Image source={require('../../assets/images/loopy3.jpg')} style={styles.gridImage} />
        <Image source={require('../../assets/images/loopy4.jpg')} style={styles.gridImage} />
        <Image source={require('../../assets/images/loopy5.jpg')} style={styles.gridImage} />
        <Image source={require('../../assets/images/loopy6.jpg')} style={styles.gridImage} />
      </View>

      <TouchableOpacity style={styles.bottomButton} onPress={() => Alert.alert('Bottom Bar Pressed')}>
        <Text style={styles.bottomText}>Bottom Bar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    paddingTop: 75,
  },

  profileSection: {
    alignItems: 'center',
    marginBottom: 20,
  },

  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 10,
    marginBottom: 10,
  },

  username: {
    fontSize: 18,
    marginTop: 10,
    fontWeight: 'bold',
    color:'hotpink',
  },

  tabSection: {
    flexDirection: 'row',
    marginBottom: 15,
  },

  tabButton: {
    flex: 1,
    padding: 15,
    alignItems: 'center',
  },

  leftTab: {
    backgroundColor: 'hotpink',
  },

  rightTab: {
    backgroundColor: 'pink',
  },

  tabText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  contentSection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    paddingHorizontal: 10,
  },

  gridImage: {
    width: '30%',
    height: 110,
    marginVertical: 12,
    borderRadius: 8,
  },

  bottomButton: {
    marginTop: 'auto',
    backgroundColor: 'deeppink',
    padding: 18,
    alignItems: 'center',
  },

  bottomText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});