import Home from '@/app/Home';
import { bootstrapStorage } from '@/storage/storageBootstrap';
import { Routes } from '@/routes';
import React, { useEffect, useState } from 'react';
import { StatusBar, View } from 'react-native';
import { colors } from '@/styles/colors';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {

  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    async function init() {
      await bootstrapStorage()
      setIsReady(true)
    }
    init()
  }, [])

  if (!isReady) {
    return null
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.gray.white }}>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle={'dark-content'} />
        <Routes />
      </SafeAreaView>
    </View>
  );
}