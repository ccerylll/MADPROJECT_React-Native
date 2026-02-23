import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

const Index = () => {
  return (
    <View style={styles.mainContainer}>
        <View style={styles.topWrapper}>
            <View style={styles.headerArea}>
                <Image source={require('../../assets/images/7.png')} style={styles.headerImg}/>
                <Text style={styles.titleText}>Sugar glider</Text>
            </View>
            <View style={styles.buttonRow}>
                <Pressable style={styles.menuBtn} onPress={() => alert('Cute sugar glider')}>
                    <Text>Menu</Text>
                </Pressable>
                <Pressable style={styles.adoptBtn} onPress={() => alert('Adopt a sugar glider')}>
                    <Text style={styles.whiteText}>Adopt</Text>
                </Pressable>
            </View>
        </View>
        <View style={styles.middleWrapper}>
            <View style={styles.galleryArea}>
                <View style={styles.imageRow}>
                    <Image source={require('../../assets/images/0.png')} style={styles.galleryImg}/>
                    <Image source={require('../../assets/images/1.png')} style={styles.headerImg}/>
                    <Image source={require('../../assets/images/2.png')} style={styles.headerImg}/>
                </View>
                <View style={styles.imageRow}>
                    <Image source={require('../../assets/images/3.png')} style={styles.galleryImg}/>
                    <Image source={require('../../assets/images/4.png')} style={styles.headerImg}/>
                    <Image source={require('../../assets/images/5.png')} style={styles.headerImg}/>
                </View>
            </View>
        </View>
        <View style={styles.footerArea}>
            <Pressable style={styles.storeBtn} onPress={() => alert('Visit our store')}>
                <Text>Visit Our store</Text>
            </Pressable>
        </View>
    </View>
  )
}

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1, 
        marginTop: 12,
    },
    topWrapper: {
        flexDirection: 'column'
    },
    headerArea: {
        padding: 48,
        gap: 16,
        alignItems: 'center',
        flexDirection: 'column',
    },
    headerImg: {
        width: 96,
        height: 96
    },
    titleText: {
        color: '#ff6b6b',
        fontWeight: 'bold',
        fontSize:24
    },
    buttonRow: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuBtn: {
        backgroundColor: 'pink',
        height: 56,
        flex: 5,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 0,
    },
    adoptBtn: {
        backgroundColor: 'purple',
        height: 56,
        flex: 5,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 0,
    },
    whiteText: {
        color: 'white'
    },
    middleWrapper: {
        marginTop: 12,
        flexDirection: 'column'
    },
    galleryArea: {
        alignItems: 'center',
        flexDirection: 'column',
    },
    imageRow: {
        padding: 16,
        gap: 24,
        alignItems: 'center',
        flexDirection: 'row',
    },
    galleryImg: {
        width: 96,
        height: 96
    },
    footerArea: {
        marginTop: 'auto',
        width : '100%', 
    },
    storeBtn: {
        backgroundColor: 'lightblue',
        height: 56,
        bottom: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 0,
    }
});

export default Index