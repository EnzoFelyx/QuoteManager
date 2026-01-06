import Home from '@/app/Home';
import { Routes } from '@/routes';
import React from 'react';
import { StatusBar } from 'react-native';

export default function App() {
  return (
    <>
      <StatusBar barStyle={'dark-content'} />
      <Routes />
    </>
  );
}