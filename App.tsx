import { Routes } from '@/routes';
import { bootstrapStorage } from '@/storage/storageBootstrap';
import { colors } from '@/styles/colors';
import React, { useEffect, useState } from 'react';
import { StatusBar, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { loadSavedLanguage } from './i18n/changeLanguage';
import './i18n';

export default function App() {

  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    async function init() {
      await bootstrapStorage();
      await loadSavedLanguage();
      setIsReady(true);
    }
    init();
  }, []);

  if (!isReady) {
    return null;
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