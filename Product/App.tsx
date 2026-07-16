import React, { useState } from 'react';
import { Text } from 'react-native';
import ProductList from './Products/Products';
import Product_Add from './Products/Product_Add';
import ProductDetail from './Products/Product_Detail';
import ProductSearch from './Products/Product_Search';

import { BottomNavigation } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
    const [index, setIndex] = useState(0);

    const [routes] = useState([
        {
            key: 'ProductList',
            title: 'Products',
            focusedIcon: () => <Text style={{ fontSize: 24 }}>📦</Text>
        },
        {
            key: 'Product_Add',
            title: 'Add',
            focusedIcon: () => <Text style={{ fontSize: 24 }}>➕</Text>
        },
        {
            key: 'ProductSearch',
            title: 'Search',
            focusedIcon: () => <Text style={{ fontSize: 24 }}>🔍</Text>
        },
        {
            key: 'Product_Detail',
            title: 'Detail',
            focusedIcon: () => <Text style={{ fontSize: 24 }}>ℹ️</Text>
        },
    ]);

    const renderScene = BottomNavigation.SceneMap({
        ProductList: ProductList,
        Product_Add: Product_Add,
        ProductSearch: ProductSearch,
        Product_Detail: ProductDetail,
    });

    return (
        <SafeAreaProvider>
            <BottomNavigation
                navigationState={{ index, routes }}
                onIndexChange={setIndex}
                renderScene={renderScene}
            />
        </SafeAreaProvider>
    );
}