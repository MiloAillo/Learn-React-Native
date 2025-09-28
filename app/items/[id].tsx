import { useLocalSearchParams } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const Item = () => {
    const { id } = useLocalSearchParams()
  return (
    <View>
      <Text>Item: {id}</Text>
    </View>
  )
}

export default Item

const styles = StyleSheet.create({})