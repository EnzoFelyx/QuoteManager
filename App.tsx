import Home from '@/app/Home';
import { bootstrapStorage } from '@/storage/storageBootstrap';
import { Routes } from '@/routes';
import React, { useEffect, useState } from 'react';
import { StatusBar } from 'react-native';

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
    <>
      <StatusBar barStyle={'dark-content'} />
      <Routes />
    </>
  );
}